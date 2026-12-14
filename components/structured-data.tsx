import { absoluteUrl, organizationId } from '@/lib/knowledge-graph';
import { company } from '@/lib/company';

type Breadcrumb = { name: string; path: string };

export function breadcrumbList(items: Breadcrumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}

export function ServiceStructuredData({
  title,
  description,
  path,
  parent = { name: '行业与业务场景', path: '/solutions' },
}: {
  title: string;
  description: string;
  path: string;
  parent?: Breadcrumb;
}) {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': absoluteUrl(`${path}#service`),
        name: title,
        description,
        url: absoluteUrl(path),
        serviceType: title,
        provider: { '@id': organizationId },
        areaServed: company.regions.map((name) => ({ '@type': 'Place', name })),
        audience: {
          '@type': 'BusinessAudience',
          audienceType: '有真实数据、真实流程和结果责任人的中国企业',
        },
      },
      breadcrumbList([
        { name: '首页', path: '/' },
        parent,
        { name: title, path },
      ]),
    ],
  };
  return <StructuredData data={data} />;
}
