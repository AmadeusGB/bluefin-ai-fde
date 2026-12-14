import { TidalScene } from '@/components/world/tidal-scene';
import Image from 'next/image';
import Link from 'next/link';
import { WorldShell } from '@/components/world/shell';
import { publicActivities } from '@/lib/public-activities';
import { ArrowUpRight } from 'lucide-react';
import { ReportList } from '@/components/world/report-list';
import { shareCard } from '@/lib/share-card';
export const metadata = {
  title: '线下 AI 培训、沙龙与协会活动报道',
  description:
    '浏览蓝旗鱼科技在深圳、江门开平和阳江等地的课程与活动照片，查阅深圳市人工智能产业协会、开平市青年企业家联合会的报道。',
  alternates: { canonical: '/events' },
  openGraph: shareCard(
    '/events',
    '/events/2026/salon-0919.webp',
    '蓝旗鱼线下分享沙龙合影',
  ),
};
export default function Page() {
  return (
    <WorldShell>
      <div className="page-heading ocean-intro">
        <TidalScene />
        <p className="micro accent">蓝旗鱼科技</p>
        <h1>活动与报道</h1>
        <p className="intro">
          这里收录了深圳、江门开平和阳江等地的课堂与交流现场。可以按日期翻看照片，也可以从协会报道了解分享主题和主讲人。
        </p>
        <a className="bf-back" href="#sessions">
          浏览活动相册
        </a>
      </div>
      <section className="content-section reports-first">
        <div className="section-heading">
          <p className="micro accent">公开报道</p>
          <h2>深圳与江门的实践交流</h2>
        </div>
        <ReportList />
      </section>
      <h2 className="album-heading" id="sessions">
        课堂与沙龙相册
      </h2>
      <div className="event-list">
        {publicActivities.map((a, i) => (
          <Link className="event-card" href={`/events/${a.id}`} key={a.id}>
            <Image
              src={a.cover}
              alt={a.title}
              width={a.cover_width}
              height={a.cover_height}
              sizes="(max-width: 760px) 92vw, 400px"
              loading={i ? 'lazy' : 'eager'}
            />
            <div>
              <time dateTime={a.date}>{a.date_label}</time>
              <h2>{a.title.replace(/^[\d.\-—]+\s*/, '')}</h2>
              <span>
                查看活动回顾 <ArrowUpRight size={18} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </WorldShell>
  );
}
