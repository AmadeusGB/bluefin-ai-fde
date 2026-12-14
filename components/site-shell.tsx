import { TidalScene } from '@/components/world/tidal-scene';
import { WorldHeader, WorldBackLink } from '@/components/world/shell';
export { WorldFooter as SiteFooter } from '@/components/world/shell';

export function SiteHeader() {
  return (
    <div className="site-page-navigation">
      <WorldHeader />
      <div className="site-page-return" id="main-content" tabIndex={-1}>
        <WorldBackLink />
      </div>
    </div>
  );
}
export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <section className="bf-page-intro ocean-intro">
      <TidalScene />
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{intro}</p>
    </section>
  );
}
