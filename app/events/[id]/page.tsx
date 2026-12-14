import { TidalScene } from '@/components/world/tidal-scene';
import { notFound } from 'next/navigation';
import { WorldShell } from '@/components/world/shell';
import { Gallery } from '@/components/world/gallery';
import { shareCard } from '@/lib/share-card';
import { publicActivities } from '@/lib/public-activities';
import Link from 'next/link';
import { activityRecaps } from '@/lib/public-copy';
import { absoluteUrl, organizationId } from '@/lib/knowledge-graph';
export function generateStaticParams() {
  return publicActivities.map((a) => ({ id: a.id }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params,
    a = publicActivities.find((a) => a.id === id);
  if (!a) notFound();
  return {
    title: activityRecaps[id]?.title || a.title,
    openGraph: shareCard(`/events/${id}`, a.cover, a.title, 'article'),
    description: activityRecaps[id]?.summary || a?.summary,
    alternates: { canonical: `/events/${id}` },
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params,
    a = publicActivities.find((a) => a.id === id);
  if (!a) notFound();
  const recap = activityRecaps[id] ?? {
    title: a.title + '回顾',
    summary: a.summary,
    observed: [],
    takeaway:
      '从现场学习走向工作应用，可以先选择一个真实任务，明确输入资料、输出要求与人工检查方法，再逐步完善自己的实践。',
    related:
      a.id === 'kaiping-0905'
        ? '/news/kaiping-2026'
        : a.id === 'agic-0827'
          ? '/news/agic-2026'
          : '/training',
  };
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': absoluteUrl(`/events/${id}#content`),
    headline: recap.title,
    description: recap.summary,
    url: absoluteUrl(`/events/${id}`),
    image: a.photos.map((p) => absoluteUrl(p.path)),
    author: {
      '@type': 'Organization',
      '@id': organizationId,
      name: '蓝旗鱼科技',
    },
    publisher: { '@id': organizationId },
    inLanguage: 'zh-CN',
    dateModified: a.updated_at,
  };
  return (
    <WorldShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="page-heading ocean-intro">
        <TidalScene />
        <p className="micro accent">{a.date_label} · 蓝旗鱼活动记录</p>
        <h1>{recap.title}</h1>
        <p className="intro">{recap.summary}</p>
        <Link className="bf-back" href="/events#sessions">
          ← 返回活动相册
        </Link>
      </div>
      <Gallery photos={a.photos} />
      <article className="public-reading">
        {recap.observed.length > 0 && (
          <>
            <h2>现场记录</h2>
            <ul>
              {recap.observed.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </>
        )}
        <h2>延伸学习与实践建议</h2>
        <p>{recap.takeaway}</p>
        <p className="quiet">
          蓝旗鱼科技依据现场影像整理 · 更新于 {a.updated_at}
        </p>
        <div className="auth-links">
          <Link href={recap.related}>
            {recap.related.startsWith('/news/')
              ? '查看协会报道'
              : '了解相关课程与实践'}{' '}
            →
          </Link>
          <Link href="/events#sessions">浏览更多活动 →</Link>
        </div>
      </article>
    </WorldShell>
  );
}
