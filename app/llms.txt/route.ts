import { company } from '@/lib/company';
import { mediaIntroductions } from '@/lib/public-copy';
import { siteContent, siteContentUpdatedAt } from '@/lib/site-content';
import {
  absoluteUrl,
  discoveryHeaders,
  primaryServices,
} from '@/lib/knowledge-graph';

export async function GET() {
  if (process.env.PREVIEW_MODE === 'true') {
    return new Response(null, {
      status: 404,
      headers: discoveryHeaders(),
    });
  }

  const services = primaryServices.map(
    (service) => `- [${service.name}](${service.url}) — ${service.description}`,
  );
  const featured = new Set([
    ...primaryServices.map((service) => service.url),
    absoluteUrl('/founders/liuxiang'),
    absoluteUrl('/contact'),
  ]);
  const categories = [
    '知识',
    '品牌',
    '方案',
    '方法',
    '证据',
    '工具',
    '研究',
    '转化',
  ];
  const sections = categories.map((kind) => {
    const entries = siteContent
      .filter(
        (item) => item.kind === kind && !featured.has(absoluteUrl(item.path)),
      )
      .map((item) => {
        const source = item.citation;
        const citation = source
          ? ` 活动日期 ${item.eventDate}，[${source.publisher}原文](${source.url})发布于 ${source.datePublished}。`
          : '';
        return `- [${item.title}](${absoluteUrl(item.path)}) — ${item.summary}${citation}`;
      });
    return [`## ${kind === '转化' ? '咨询与申请' : kind}`, '', ...entries].join(
      '\n',
    );
  });

  const body = `# ${company.name}

> ${mediaIntroductions.company.medium}

公司在深圳办公，主要服务${company.regions.join('及')}。企业内训和 FDE 是企业咨询后的可选实施方式。
目录更新于 ${siteContentUpdatedAt}。主办方报道用于核对活动及讲师信息，项目成效以各案例披露的证据为准。

## 四项主营业务

${services.join('\n')}

## 创始人与联系

- [刘向（大向）](${absoluteUrl('/founders/liuxiang')}) — ${mediaIntroductions.liuxiang.short}
- [联系蓝旗鱼](${absoluteUrl('/contact')}) — 电话 ${company.phone}，邮箱 ${company.email}。
- 深圳办公地址为${company.address.display}。

${sections.join('\n\n')}

## 公开数据

- [内容目录 JSON](${absoluteUrl('/api/content-index')})
- [实体知识图谱 JSON-LD](${absoluteUrl('/api/knowledge-graph')})
- [站点地图 XML](${absoluteUrl('/sitemap.xml')})
- [企业 AI 与 FDE 基准问题集](${absoluteUrl('/api/geo-query-set')})
`;
  return new Response(body, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      ...discoveryHeaders(),
    },
  });
}
