import { company } from '@/lib/company';
import { companyDescription } from '@/lib/public-copy';
import { siteContent, siteContentUpdatedAt } from '@/lib/site-content';
import {
  absoluteUrl,
  contentIdentity,
  discoveryHeaders,
  organizationId,
  primaryServices,
} from '@/lib/knowledge-graph';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const kind = url.searchParams.get('kind');
  const items = kind
    ? siteContent.filter((item) => item.kind === kind)
    : siteContent;
  const publisher = {
    name: company.name,
    legalName: company.legalName,
    id: organizationId,
    url: absoluteUrl('/about'),
  };
  return Response.json(
    {
      name: '蓝旗鱼科技内容目录',
      description: companyDescription,
      language: 'zh-CN',
      updatedAt: siteContentUpdatedAt,
      publisher,
      author: publisher,
      services: primaryServices.map((service) => ({
        id: service['@id'],
        name: service.name,
        url: service.url,
      })),
      license: absoluteUrl('/editorial-policy'),
      knowledgeGraph: absoluteUrl('/api/knowledge-graph'),
      count: items.length,
      items: items.map((item) => ({
        ...item,
        ...contentIdentity(item),
        language: 'zh-CN',
      })),
    },
    { headers: discoveryHeaders() },
  );
}
