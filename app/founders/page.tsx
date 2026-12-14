import { TidalScene } from '@/components/world/tidal-scene';
import Image from 'next/image';
import Link from 'next/link';
import { WorldShell } from '@/components/world/shell';
import { ReportList } from '@/components/world/report-list';
import { founders } from '@/lib/company';
import { ArrowUpRight } from 'lucide-react';
export const metadata = {
  title: '创始团队',
  description:
    '认识蓝旗鱼科技的刘向、郭斌与邹英鹏，连接企业经营、技术实施与商务实践。',
  alternates: { canonical: '/founders' },
};
export default function Page() {
  return (
    <WorldShell>
      <div className="page-heading ocean-intro">
        <TidalScene />
        <p className="micro accent">蓝旗鱼科技</p>
        <h1>创始团队</h1>
        <p className="intro">
          刘向从经营和培训入手，郭斌负责技术实践，邹英鹏对接企业需求。选择成员，了解他们的行业经历与工作方向。
        </p>
      </div>
      <div className="founder-grid">
        {founders.map((p) => (
          <Link
            href={`/founders/${p.slug}`}
            className="founder-card"
            key={p.slug}
          >
            <Image
              className={`portrait-${p.slug}`}
              src={p.image}
              alt={`${p.name}，${p.role}`}
              width={p.width}
              height={p.height}
              sizes="(max-width: 700px) 90vw, 30vw"
            />
            <div>
              <span>{p.role}</span>
              <h2>
                {p.name} {p.alias && <small>{p.alias}</small>}
                <ArrowUpRight />
              </h2>
            </div>
          </Link>
        ))}
      </div>
      <section className="content-section">
        <div className="section-heading">
          <h2>团队分享与公开报道</h2>
        </div>
        <ReportList />
      </section>
    </WorldShell>
  );
}
