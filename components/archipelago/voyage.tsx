'use client';
/* finesse · brand · a continuous playable night archipelago, real water, four working models */
import {
  useState,
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Compass,
  Gamepad2,
  BookOpen,
  ChevronRight,
  Minus,
  Plus,
  Scan,
  Pause,
  Play,
  Menu,
  X,
  MapPin,
  Check,
  Factory,
  GraduationCap,
  Orbit,
  Move,
  Map,
  MousePointer2,
  FileText,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { PersonalWechatTrigger } from '../world/personal-wechat-trigger';
import type { mountIslands } from './engine';
import { berth, chart, isPublicRoute } from './chart';

type Engine = NonNullable<ReturnType<typeof mountIslands>>;
const icons = [BookOpen, GraduationCap, Factory, Orbit];
const pauseKey = 'bluefin:pause-motion';
const modeKey = 'bluefin:reader';
const progressKey = 'bluefin:harbours:v1';
const stories = [
  '/library/daxiang-ai-production-system.html',
  '/library/daxiang-life-guide.html',
];
const pages = [
  ['AI 群岛', '/'],
  ['知识库', '/knowledge'],
  ['活动与报道', '/events'],
  ['关于蓝旗鱼', '/about'],
] as const;
function get(k: string, local = false) {
  try {
    return (local ? localStorage : sessionStorage).getItem(k);
  } catch {
    return null;
  }
}
function save(k: string, v: string, local = false) {
  try {
    (local ? localStorage : sessionStorage).setItem(k, v);
  } catch {
    /* Optional convenience */
  }
}
function tint(i: number) {
  return { '--isle': chart[i].color } as CSSProperties;
}

export function Voyage({ children }: { children: ReactNode }) {
  const path = usePathname(),
    router = useRouter();
  const enabled = isPublicRoute(path);
  const dock = useRef<HTMLDivElement>(null),
    deck = useRef<HTMLDivElement>(null),
    content = useRef<HTMLDivElement>(null);
  const game = useRef<Engine | null>(null),
    guide = useRef<HTMLDialogElement>(null);
  const [ready, setReady] = useState(false),
    [blocked, setBlocked] = useState(false),
    [reader, setReader] = useState(false);
  const [selected, select] = useState(-1),
    [near, setNear] = useState(-1),
    [part, setPart] = useState(0);
  const [visited, setVisited] = useState(0),
    [paused, pause] = useState(false),
    [menu, showMenu] = useState(false),
    [full, setFull] = useState(false);
  const [article, setArticle] = useState(-1);
  const active = ready && enabled && !reader;
  const reading = path !== '/' || article !== -1;
  const zone = article !== -1 ? 0 : reading ? berth(path) : selected;
  const chosen = chart[selected];
  const visible = active && !reading && selected >= 0;
  function logVisit(n: number) {
    if (n < 0) return;
    const mask = Number(get(progressKey)) | 0 | (1 << n);
    save(progressKey, String(mask));
    setVisited(mask);
  }
  function visit(n: number) {
    showMenu(false);
    setPart(0);
    select(n);
    game.current?.inspect(0);
    if (n >= 0) {
      dock.current?.focus({ preventScroll: true });
      const url = '#island-' + (n + 1);
      if (location.hash.startsWith('#island-'))
        history.replaceState(null, '', url);
      else history.pushState(null, '', url);
    } else if (location.hash)
      history.replaceState(null, '', location.pathname + location.search);
  }
  function closeArticle() {
    setArticle(-1);
    history.replaceState(null, '', location.pathname + location.search);
  }
  function map() {
    setArticle(-1);
    visit(-1);
    if (path !== '/') router.push('/');
    else {
      window.scrollTo(0, 0);
      dock.current?.focus({ preventScroll: true });
    }
  }
  function readingMode(value: boolean) {
    save(modeKey, String(value));
    setReader(value);
    showMenu(false);
    if (value && location.hash.startsWith('#island-')) visit(-1);
    if (!value && path === '/' && location.hash)
      history.replaceState(null, '', location.pathname + location.search);
    window.scrollTo(0, 0);
  }
  useEffect(() => {
    if (!enabled) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    function preference() {
      setReader(
        (path === '/' &&
          !!location.hash &&
          !/^#(island-[1-4]|read-theory|read-interview)$/.test(
            location.hash,
          )) ||
          get(modeKey) === 'true' ||
          (get(modeKey) !== 'false' &&
            (reduce.matches ||
              !!(
                navigator as Navigator & { connection?: { saveData?: boolean } }
              ).connection?.saveData)),
      );
      pause(reduce.matches || get(pauseKey, true) === 'true');
    }
    const init = requestAnimationFrame(() => {
      preference();
      setVisited(Number(get(progressKey)) | 0);
    });
    const onFull = () => setFull(!!document.fullscreenElement);
    reduce.addEventListener('change', preference);
    document.addEventListener('fullscreenchange', onFull);
    return () => {
      cancelAnimationFrame(init);
      reduce.removeEventListener('change', preference);
      document.removeEventListener('fullscreenchange', onFull);
    };
  }, [enabled, path]);
  useEffect(() => {
    const host = dock.current;
    if (!host || !enabled || reader || blocked) return;
    if (
      get(modeKey) !== 'false' &&
      (get(modeKey) === 'true' ||
        matchMedia('(prefers-reduced-motion: reduce)').matches ||
        (navigator as Navigator & { connection?: { saveData?: boolean } })
          .connection?.saveData)
    )
      return;
    let alive = true;
    const fail = () => {
      if (alive) {
        setReady(false);
        setBlocked(true);
      }
    };
    void import('./engine')
      .then(({ mountIslands }) => {
        if (!alive) return;
        const labels = Array.from(
          deck.current!.querySelectorAll<HTMLElement>('.isle-pin'),
        );
        game.current = mountIslands(host, labels, {
          visit,
          near: setNear,
          failed: fail,
        });
        if (!game.current) {
          fail();
          return;
        }
        setReady(true);
      })
      .catch(fail);
    return () => {
      alive = false;
      game.current?.dispose();
      game.current = null;
      host.replaceChildren();
      setReady(false);
    };
  }, [enabled, reader, blocked]);
  useEffect(() => {
    function address() {
      const hash = location.hash;
      const found = /^#island-([1-4])$/.exec(hash);
      const id = path === '/' && found ? Number(found[1]) - 1 : -1;
      select(id);
      setPart(0);
      showMenu(false);
      setArticle(
        hash === '#read-theory' ? 0 : hash === '#read-interview' ? 1 : -1,
      );
      if (path === '/' && hash && !found && !hash.startsWith('#read-')) {
        setReader(true);
        requestAnimationFrame(() =>
          document.getElementById(hash.slice(1))?.scrollIntoView(),
        );
      }
    }
    address();
    window.addEventListener('popstate', address);
    window.addEventListener('hashchange', address);
    return () => {
      window.removeEventListener('popstate', address);
      window.removeEventListener('hashchange', address);
    };
  }, [path]);
  useEffect(() => {
    if (!active) return;
    game.current?.navigate(zone, reading);
    const tick = requestAnimationFrame(() => {
      if (zone >= 0 && (!reading || chart[zone].url.split('#')[0] === path))
        logVisit(zone);
    });
    if (reading && !location.hash)
      content.current?.scrollTo({ top: 0, behavior: 'instant' });
    if (reading && location.hash && !location.hash.startsWith('#read-')) {
      requestAnimationFrame(() =>
        document
          .getElementById(location.hash.slice(1))
          ?.scrollIntoView({ behavior: 'instant' }),
      );
    }
    return () => cancelAnimationFrame(tick);
  }, [zone, reading, active, path]);
  useEffect(() => {
    game.current?.pause(paused);
  }, [paused, active]);
  useEffect(() => {
    if (!active) return;
    function keys(e: KeyboardEvent) {
      if (e.key !== 'Escape' || document.querySelector('dialog[open]')) return;
      if (menu) showMenu(false);
      else if (article >= 0) closeArticle();
      else if (reading || selected >= 0) map();
      else game.current?.center();
    }
    function story(e: MouseEvent) {
      if (
        e.button !== 0 ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        e.metaKey ||
        !(e.target instanceof Element)
      )
        return;
      const a = e.target.closest('a');
      if (!a || a.target === '_blank') return;
      if (a.getAttribute('href') === '#main-content' && path === '/') {
        readingMode(true);
        return;
      }
      const n = stories.indexOf(a.pathname);
      if (n < 0 || a.origin !== location.origin) return;
      e.preventDefault();
      e.stopPropagation();
      showMenu(false);
      history.pushState(null, '', n ? '#read-interview' : '#read-theory');
      setArticle(n);
    }
    document.addEventListener('click', story, true);
    window.addEventListener('keydown', keys);
    return () => {
      document.removeEventListener('click', story, true);
      window.removeEventListener('keydown', keys);
    };
  });
  function inspect(i: number) {
    setPart(i);
    game.current?.inspect(i);
  }
  function soundless() {
    const value = !paused;
    pause(value);
    save(pauseKey, String(value), true);
  }
  const number = [0, 1, 2, 3].filter((i) => visited & (1 << i)).length;
  const controls = (short = false) => (
    <div className="isle-tools">
      {!short && (
        <>
          <button
            aria-label="放大场景"
            title="放大"
            onClick={() => game.current?.magnify(0.86)}
          >
            <Plus />
          </button>
          <button
            aria-label="缩小场景"
            title="缩小"
            onClick={() => game.current?.magnify(1.16)}
          >
            <Minus />
          </button>
          <button
            aria-label="重置视角"
            title="重置视角"
            onClick={() => game.current?.center()}
          >
            <Scan />
          </button>
        </>
      )}
      <button
        aria-label={paused ? '播放动画' : '暂停动画'}
        title={paused ? '播放动画' : '暂停动画'}
        onClick={soundless}
      >
        {paused ? <Play /> : <Pause />}
      </button>
      {!short && (
        <button
          className="isle-full"
          hidden={!ready || !document.fullscreenEnabled}
          aria-label={full ? '退出全屏' : '全屏探索'}
          title="全屏"
          onClick={() => {
            void (
              document.fullscreenElement
                ? document.exitFullscreen()
                : document.documentElement.requestFullscreen()
            ).catch(() => {});
          }}
        >
          {full ? <Minimize2 /> : <Maximize2 />}
        </button>
      )}
    </div>
  );
  const readingPanel = article < 0 && reading;
  return (
    <div
      data-voyage=""
      ref={deck}
      data-starting={enabled && !active && !reader && !blocked ? '' : undefined}
      data-scene={
        active ? (reading ? 'reader' : visible ? 'shore' : 'map') : undefined
      }
    >
      {enabled && (
        <div className="isle-hud" aria-hidden={!active}>
          <div
            className="isle-sea"
            tabIndex={-1}
            ref={dock}
            aria-label="蓝旗鱼 AI 群岛，拖动转动镜头，方向键控制蓝旗鱼"
          />
          <div className="isle-glass" />
          <header className="isle-bar">
            <button
              className="isle-logo"
              onClick={() => {
                map();
                game.current?.center();
              }}
              aria-label="蓝旗鱼科技，回到群岛"
            >
              <Image
                width={1800}
                height={524}
                sizes="144px"
                src="/brand/bluefin-logo-lockup.png"
                alt="蓝旗鱼 AI"
              />
            </button>
            <nav aria-label="群岛导航" className="isle-nav">
              {pages.map(([label, href], i) =>
                i === 0 ? (
                  <button
                    key={href}
                    aria-current={!reading ? 'page' : undefined}
                    onClick={map}
                  >
                    <Compass />
                    {label}
                  </button>
                ) : (
                  <Link
                    href={href}
                    key={href}
                    aria-current={path === href ? 'page' : undefined}
                  >
                    {label}
                  </Link>
                ),
              )}
            </nav>
            <div className="isle-bar-actions">
              {article === -1 && (
                <button
                  className="isle-reading"
                  onClick={() => readingMode(true)}
                  title="切换到阅读模式"
                >
                  <FileText />
                  <span>阅读模式</span>
                </button>
              )}
              <PersonalWechatTrigger />
              <button
                className="isle-menu-button"
                aria-expanded={menu}
                aria-label={menu ? '关闭导航' : '打开导航'}
                onClick={() => showMenu(!menu)}
              >
                {menu ? <X /> : <Menu />}
              </button>
            </div>
          </header>
          {menu && (
            <>
              <button
                className="isle-cover"
                aria-label="收起菜单"
                onClick={() => showMenu(false)}
              />
              <nav className="isle-menu">
                <button onClick={map}>AI 群岛</button>
                {[
                  ['服务总览', '/services'],
                  ...pages.slice(1),
                  ['联系蓝旗鱼', '/contact'],
                  ['大向未来 AI 生产系统理论', stories[0]],
                ].map(([text, href]) => (
                  <Link key={href} href={href} onClick={() => showMenu(false)}>
                    {text}
                    <ArrowUpRight />
                  </Link>
                ))}
                <button onClick={() => readingMode(true)}>
                  阅读模式
                  <FileText />
                </button>
              </nav>
            </>
          )}
          <nav
            className="isle-pins"
            aria-label="选择业务岛屿"
            hidden={reading || visible}
          >
            {chart.map((c, i) => {
              const Icon = icons[i];
              return (
                <button
                  key={c.name}
                  aria-label={c.name}
                  className="isle-pin"
                  style={tint(i)}
                  onClick={() => visit(i)}
                  onPointerEnter={() => game.current?.setHover(i)}
                  onPointerLeave={() => game.current?.setHover(-1)}
                  onFocus={() => game.current?.setHover(i)}
                  onBlur={() => game.current?.setHover(-1)}
                >
                  <span>{visited & (1 << i) ? <Check /> : <Icon />}</span>
                  {c.name}
                  <ChevronRight />
                </button>
              );
            })}
          </nav>
          <div
            className="isle-beacons"
            hidden={!visible}
            style={tint(selected < 0 ? 0 : selected)}
          >
            {[0, 1, 2].map((i) => (
              <button
                type="button"
                key={i}
                aria-label={chosen?.stops[i][0]}
                className="isle-beacon"
                aria-pressed={part === i}
                title={chosen?.stops[i][0]}
                onClick={() => inspect(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>
          {active && !reading && !visible && (
            <>
              <div className="isle-log" aria-live="polite">
                <div>
                  <Compass />
                  <strong>蓝旗鱼 AI 群岛</strong>
                </div>
                <div className="isle-tally">
                  <span>已探索 {number} / 4</span>
                  {chart.map((c, i) => (
                    <i
                      key={i}
                      style={tint(i)}
                      data-found={!!(visited & (1 << i))}
                    />
                  ))}
                </div>
              </div>
              <div className="isle-bottom">
                <button
                  type="button"
                  aria-label="拖动摇杆，控制蓝旗鱼"
                  className="isle-steer"
                  onPointerDown={(e) =>
                    e.currentTarget.setPointerCapture(e.pointerId)
                  }
                  onPointerMove={(e) => {
                    const el = e.currentTarget;
                    if (!el.hasPointerCapture(e.pointerId)) return;
                    const b = el.getBoundingClientRect(),
                      dx = e.clientX - b.left - b.width / 2,
                      dy = e.clientY - b.top - b.height / 2;
                    const factor = Math.max(24, Math.hypot(dx, dy));
                    (el.firstElementChild as HTMLElement).style.transform =
                      'translate(' +
                      (dx / factor) * 22 +
                      'px,' +
                      (dy / factor) * 22 +
                      'px)';
                    game.current?.steer(dx / factor, dy / factor);
                  }}
                  onLostPointerCapture={(e) => {
                    game.current?.steer(0, 0);
                    (
                      e.currentTarget.firstElementChild as HTMLElement
                    ).style.transform = 'none';
                  }}
                >
                  <span>
                    <Move />
                  </span>
                </button>
                <button
                  type="button"
                  className="isle-help"
                  onClick={() => guide.current?.showModal()}
                >
                  <Gamepad2 />
                  玩法
                </button>
                {near >= 0 ? (
                  <button
                    className="isle-enter"
                    style={tint(near)}
                    onClick={() => visit(near)}
                  >
                    进入{chart[near].place}
                    <ArrowRight />
                  </button>
                ) : number === 4 ? (
                  <a className="isle-enter" style={tint(1)} href={stories[0]}>
                    <BookOpen />
                    四岛已探索 · 阅读大向的 AI 理论
                  </a>
                ) : (
                  <p>
                    <MousePointer2 />
                    点岛探索<span>　·　拖动环视　·　方向键游动</span>
                  </p>
                )}
                {controls()}
              </div>
            </>
          )}
          {visible && (
            <>
              <button className="isle-back" onClick={map}>
                <ArrowLeft />
                返回群岛
              </button>
              <aside
                key={selected}
                className="isle-info"
                aria-label={chosen.name}
                style={tint(selected)}
              >
                <div className="isle-kicker">
                  <MapPin />
                  {chosen.place}
                  <span>0{selected + 1} / 04</span>
                </div>
                <h2>{chosen.name}</h2>
                <p className="isle-hook">{chosen.title}</p>
                <fieldset className="isle-steps" aria-label="业务场景">
                  {chosen.stops.map(([name], i) => (
                    <button
                      aria-pressed={part === i}
                      key={i}
                      onClick={() => inspect(i)}
                    >
                      {name}
                    </button>
                  ))}
                </fieldset>
                <p aria-live="polite" className="isle-copy">
                  {chosen.stops[part][1]}
                </p>
                <div className="isle-cta">
                  <Link href={chosen.url}>
                    {chosen.action}
                    <ArrowUpRight />
                  </Link>
                  <button onClick={() => visit((selected + 1) % 4)}>
                    下一座岛
                    <ArrowRight />
                  </button>
                </div>
              </aside>
              <div className="isle-stage-tools">
                {controls(true)}
                <span>
                  <Move />
                  拖动环视
                </span>
              </div>
            </>
          )}
          {reading && active && (
            <>
              <button
                className="isle-back"
                onClick={article === -1 ? map : closeArticle}
              >
                <ArrowLeft />
                {article >= 0 ? '合上长文' : '返回群岛'}
              </button>
              <div className="isle-stage-tools">
                {controls(true)}
                <button className="isle-side-map" onClick={map}>
                  <Map />
                  探索群岛
                </button>
              </div>
            </>
          )}
          <dialog className="isle-guide" ref={guide}>
            <div>
              <button
                aria-label="关闭玩法"
                onClick={() => guide.current?.close()}
              >
                <X />
              </button>
              <Gamepad2 />
              <h2>驾驶蓝旗鱼，探索四座岛</h2>
              <p>
                点建筑或岛名可以直接靠岸。点水面让蓝旗鱼游过去，用方向键、W A S
                D 或手机摇杆也能控制方向。靠近岛屿后按回车进入。
              </p>
              <p>
                拖动画面环视，滚轮缩放。按 1 到 4 直达各岛，Esc
                返回群岛。每座岛第一次到访后都会点亮一格进度。点建筑上的数字，可以查看不同业务场景。
              </p>
              <div>
                {chart.map((c, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      guide.current?.close();
                      visit(i);
                    }}
                    style={tint(i)}
                  >
                    0{i + 1}　{c.name}
                  </button>
                ))}
              </div>
            </div>
          </dialog>
        </div>
      )}
      {enabled && !active && (reader || blocked) && (
        <button
          className="isle-restart"
          onClick={() => {
            setBlocked(false);
            readingMode(false);
          }}
        >
          <Compass />
          {blocked ? '重试 3D 群岛' : '进入 3D 群岛'}
        </button>
      )}
      {active && article >= 0 && (
        <div className="isle-article">
          <iframe
            title={article ? '大向人生指南' : '大向未来 AI 生产系统理论'}
            src={stories[article]}
            onLoad={(e) => {
              const doc = e.currentTarget.contentDocument;
              if (!doc) return;
              for (const a of doc.links) {
                if (a.getAttribute('href')?.startsWith('/')) a.target = '_top';
              }
            }}
          />{' '}
        </div>
      )}
      <div
        ref={content}
        className="voyage-document"
        hidden={active && !readingPanel}
      >
        {children}
      </div>
    </div>
  );
}
