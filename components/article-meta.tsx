import { breadcrumbList, StructuredData } from '@/components/structured-data';
import { absoluteUrl, organizationId } from '@/lib/knowledge-graph';
import { siteContent } from '@/lib/site-content';

export function ArticleMeta({
  title,
  description,
  path,
  date,
  status = '方法文章',
}: {
  title: string;
  description: string;
  path: string;
  date?: string;
  status?: string;
}) {
  const updatedAt =
    date ?? siteContent.find((item) => item.path === path)?.updatedAt;
  const section = path.startsWith('/knowledge/')
    ? { name: 'AI 实战知识库', path: '/knowledge' }
    : path.startsWith('/evidence/')
      ? { name: '案例与证据', path: '/evidence' }
      : null;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${absoluteUrl(path)}#article`,
        headline: title,
        description,
        dateModified: updatedAt,
        inLanguage: 'zh-CN',
        mainEntityOfPage: absoluteUrl(path),
        author: { '@id': organizationId },
        publisher: { '@id': organizationId },
      },
      breadcrumbList([
        { name: '首页', path: '/' },
        ...(section ? [section] : []),
        { name: title, path },
      ]),
    ],
  };
  return (
    <>
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-7 gap-y-2 px-5 py-5 text-base text-[#bbccdf]">
        {section && (
          <a
            href={section.path}
            className="inline-flex min-h-11 items-center text-primary"
          >
            ← 返回{section.name}
          </a>
        )}
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <span>蓝旗鱼 AI FDE 研究与交付团队</span>
          {updatedAt && <time dateTime={updatedAt}>更新于 {updatedAt}</time>}
          <span>{status}</span>
        </div>
      </div>
      <StructuredData data={schema} />
    </>
  );
}
