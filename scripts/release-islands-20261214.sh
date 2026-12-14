#!/usr/bin/env bash
# Run from the production checkout with the verified, full release commit ID.
set -euo pipefail
umask 077
cd /home/admin/bluefin-ai-fde
stop() { echo "STOP: $*" >&2; exit 1; }
[[ $# == 1 && $1 =~ ^[a-f0-9]{40}$ ]] || stop 'expected a full commit ID'
target=$1
exec 9>"$HOME/.bluefin-deploy.lock"
flock -n 9 || stop 'a release is already running'
[[ $(git branch --show-current) == codex/bluefin-ai-world ]] || stop 'wrong branch'
[[ $(git rev-parse --verify origin/codex/bluefin-ai-world) == "$target" ]] || stop 'remote version mismatch'
git merge-base --is-ancestor HEAD "$target" || stop 'diverged checkout'
git diff --quiet HEAD -- . ':!package-lock.json' || stop 'unexpected tracked changes'
git diff --quiet HEAD "$target" -- package-lock.json compose.yaml Dockerfile scripts/deploy-aliyun.sh scripts/backup-sqlite.sh || stop 'review build changes first'

# Check the effective origin as well as the persistent volume. Do not print secrets.
unset SITE_URL SITE_ADDRESS
grep -Eq '^SITE_URL=https://lqy-ai\.com/?[[:space:]]*$' .env || stop 'unexpected origin'
docker compose config | awk '
  $1=="SITE_URL:" { n++; if ($2 !~ /^https:\/\/lqy-ai\.com\/?$/) bad=1 }
  END {exit (n<1 || bad)}
' || stop 'wrong build origin'
web=bluefin-ai-fde-web
[[ $(docker compose ps -q web) == "$(docker inspect "$web" -f '{{.Id}}')" ]] || stop 'unexpected web container'
[[ $(docker inspect "$web" -f '{{range .Mounts}}{{if eq .Destination "/app/data"}}{{.Name}}{{end}}{{end}}') == bluefin-ai-fde-data ]] || stop 'unexpected volume'
(( $(df -Pk . | awk 'NR==2 {print $4}') >= 6000000 )) || stop 'insufficient disk'
# Linux reserves one page for the header on a 2 GiB swapfile.
(( $(awk '/^SwapTotal:/ {print $2}' /proc/meminfo) >= 2097148 )) || stop '2 GiB build swap required'
origin=https://lqy-ai.com
get() { curl -fsS --connect-timeout 5 --max-time 20 "$origin$1" -o "$2"; }
dir=$(mktemp -d "$HOME/bluefin-islands-release-XXXXXXXX")
echo "Release records: $dir"
get /api/health "$dir/before.json" && grep -q '"ok":true' "$dir/before.json" || stop 'current site not healthy'
cp -p .env compose.yaml package-lock.json "$dir/"
git rev-parse HEAD >"$dir/previous-commit.txt"
echo "$target" >"$dir/target.txt"
rollback=bluefin-ai-fde-web:rollback-$(date +%Y%m%d-%H%M%S)
docker image tag "$(docker inspect "$web" -f '{{.Image}}')" "$rollback"
echo "$rollback" >"$dir/rollback-image.txt"
echo "Saved $rollback"
count_members() {
  docker compose exec -T web node --no-warnings -e '
    const db=new (require("node:sqlite").DatabaseSync)("/app/data/bluefin.db",{readOnly:true});
    console.log(db.prepare("SELECT COUNT(*) AS n FROM community_members").get().n);'
}
count_members >"$dir/members-before"
git merge --ff-only --quiet "$target"
[[ $(git rev-parse HEAD) == "$target" ]] || stop 'checkout mismatch'
echo "Building $target"
# This entry point backs up SQLite before switching images. Its immediate
# health probe can run before Next.js listens, so verify actual readiness.
code=0
bash scripts/deploy-aliyun.sh >"$dir/deploy.log" 2>&1 || code=$?
echo "Deploy script exit $code"
backup=$(grep -oE 'backups/bluefin-db-[0-9]{8}-[0-9]{6}\.tar\.gz' "$dir/deploy.log" | tail -1 || true)
if [[ -z "$backup" ]]; then
  grep -Ei 'error:|failed to solve|permission denied|insufficient|out of memory|no space left' "$dir/deploy.log" | tail -3 | cut -c1-160 || true
  stop 'missing backup or build failed; check deploy.log'
fi
echo "Database snapshot: $backup"
ready=false
for attempt in {1..20}; do
  if get /api/health "$dir/health.json" && grep -q '"ok":true' "$dir/health.json" &&
     get / "$dir/home.html" && grep -q 'data-voyage=' "$dir/home.html"; then
    ready=true
    break
  fi
  sleep 3
done
"$ready" || stop 'health or homepage failed; check deploy.log and saved rollback image'
# The production backup directory is root-only. Read just this archive
# through the same local Docker image used to create it, without extracting.
docker run --rm --network none --read-only \
  --mount "type=bind,src=$PWD/$backup,dst=/snapshot.tar.gz,readonly" \
  caddy:2-alpine tar -tzf /snapshot.tar.gz | grep -E '(^|/)bluefin\.db$' >/dev/null || stop 'backup integrity check failed'
count_members >"$dir/members-after"
(( $(cat "$dir/members-after") >= $(cat "$dir/members-before") )) || stop 'member count decreased'
echo 'Member count check passed'
for path in /services/personal-knowledge /training /services#enterprise-consulting /partners; do
  grep -Fq "href=\"$path\"" "$dir/home.html" || stop "missing link $path"
done
get /robots.txt "$dir/robots.txt"
grep -Fxq 'Allow: /' "$dir/robots.txt" || stop 'check robots'
get /sitemap.xml "$dir/sitemap.xml"
get /llms.txt "$dir/llms.txt"
for path in /services/personal-knowledge /training /services /partners /knowledge /library/daxiang-ai-production-system.html; do
  get "$path" /dev/null
  grep -Fq "<loc>$origin$path</loc>" "$dir/sitemap.xml" || stop "sitemap missing $path"
  grep -Fq "($origin$path)" "$dir/llms.txt" || stop "llms missing $path"
done
docker compose ps
echo "RELEASE_OK $target"
