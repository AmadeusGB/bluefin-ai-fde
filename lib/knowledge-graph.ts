import {
  serviceSummaries,
  siteContent,
  siteContentUpdatedAt,
  type SiteContentItem,
} from '@/lib/site-content';
import { companyDescription } from '@/lib/public-copy';
import { company, founders, reports } from '@/lib/company';

const defaultSiteUrl = 'https://lqy-ai.com';

function configuredSiteUrl() {
  const candidate = process.env.SITE_URL?.trim() || defaultSiteUrl;
  try {
    const url = new URL(candidate);
    if (!['http:', 'https:'].includes(url.protocol)) return defaultSiteUrl;
    return url.origin;
  } catch {
    return defaultSiteUrl;
  }
}

export const siteUrl = configuredSiteUrl();
export const organizationId = `${siteUrl}/#organization`;
export const websiteId = `${siteUrl}/#website`;
export const authorId = organizationId;
export const fdeTermId = `${siteUrl}/fde#term`;
export const fdeMethodId = `${siteUrl}/fde#method`;

export function absoluteUrl(path: string) {
  return `${siteUrl}${path === '/' ? '' : path}`;
}

export function discoveryHeaders(): Record<string, string> {
  return process.env.PREVIEW_MODE === 'true'
    ? { 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' }
    : { 'cache-control': 'public, max-age=3600' };
}

const people = founders.map((person) => ({
  '@type': 'Person',
  '@id': absoluteUrl(`/founders/${person.slug}#person`),
  name: person.name,
  ...(person.alias ? { alternateName: person.alias } : {}),
  jobTitle: person.role.split(' · ')[0],
  image: absoluteUrl(person.image),
  url: absoluteUrl(`/founders/${person.slug}`),
  mainEntityOfPage: { '@id': absoluteUrl(`/founders/${person.slug}#profile`) },
  worksFor: { '@id': organizationId },
  subjectOf: person.reports.map((slug) => ({
    '@id': absoluteUrl(`/news/${slug}#page`),
  })),
}));

const organization = {
  '@type': 'Organization',
  '@id': organizationId,
  name: company.name,
  alternateName: ['蓝旗鱼 AI', '蓝旗鱼Ai', '蓝旗鱼AI科技'],
  legalName: company.legalName,
  foundingDate: company.foundedISO,
  url: siteUrl,
  logo: {
    '@type': 'ImageObject',
    url: `${siteUrl}/brand/bluefin-logo-lockup.png`,
    caption: '蓝旗鱼Ai｜探索 · 实践 · 共创',
  },
  slogan: '探索 · 实践 · 共创',
  description: companyDescription,
  telephone: company.phone,
  email: company.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: company.address.streetAddress,
    addressLocality: company.address.addressLocality,
    addressRegion: company.address.addressRegion,
    addressCountry: company.address.addressCountry,
  },
  founder: people
    .filter((person) => person.jobTitle.includes('创始人'))
    .map((person) => ({
      '@type': 'Person',
      '@id': person['@id'],
      name: person.name,
      url: person.url,
    })),
  subjectOf: reports.map((report) => ({
    '@id': absoluteUrl(`/news/${report.slug}#page`),
  })),
  location: company.offices.map((name) => ({ '@type': 'Place', name })),
  areaServed: company.regions.map((name) => ({ '@type': 'Place', name })),
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: company.phone,
    email: company.email,
    contactType: '个人AI知识库、深圳线下培训、企业AI咨询与协会商会会议合作',
    availableLanguage: 'zh-CN',
    url: `${siteUrl}/contact`,
  },
  knowsAbout: [
    { '@id': fdeTermId },
    'Codex+Obsidian个人知识库成长系统',
    'AI初学者入门',
    'AI图片创作',
    '深圳线下AI实战培训',
    '工厂AI业务梳理',
    '电商AI业务梳理',
    '协会商会AI会议合作',
    '企业 AI 落地',
    '企业AI内训',
    '最小可行部署 MVD',
    '企业 AI 现场诊断',
    '生产部署与采用',
  ],
  publishingPrinciples: `${siteUrl}/editorial-policy`,
};

const methods = [
  {
    '@type': 'DefinedTerm',
    '@id': fdeTermId,
    name: 'Forward Deployed Engineering',
    alternateName: ['FDE', '前线部署工程', '前向部署工程'],
    description:
      '由工程师直接进入客户真实业务现场，与业务人员共同发现问题、接触数据、构建系统并推动采用，并以可核验业务结果为交付证据的工作方式。',
    inDefinedTermSet: `${siteUrl}/knowledge`,
    url: `${siteUrl}/fde`,
  },
  {
    '@type': 'HowTo',
    '@id': fdeMethodId,
    name: '蓝旗鱼 FDE 五阶段交付方法',
    description: '诊断、MVD、生产部署、采用、复制。',
    inLanguage: 'zh-CN',
    url: `${siteUrl}/fde`,
    author: { '@id': authorId },
    publisher: { '@id': organizationId },
    step: ['诊断', 'MVD', '生产部署', '采用', '复制'].map((name, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name,
    })),
  },
];

export const primaryServices = [
  {
    '@type': 'Service',
    '@id': `${siteUrl}/services/personal-knowledge#service`,
    name: 'Codex+Obsidian个人知识库成长系统',
    serviceType: '个人AI知识库安装配置与成长辅导',
    description: serviceSummaries.personal,
    url: `${siteUrl}/services/personal-knowledge`,
    provider: { '@id': organizationId },
    areaServed: company.regions.map((name) => ({ '@type': 'Place', name })),
    audience: {
      '@type': 'Audience',
      audienceType: 'AI初学者、内容创作者、管理者与个体经营者',
    },
  },
  {
    '@type': 'Service',
    '@id': `${siteUrl}/training#service`,
    name: '深圳线下AI实战培训',
    serviceType: '深圳线下AI实战培训',
    description: serviceSummaries.training,
    url: `${siteUrl}/training`,
    provider: { '@id': organizationId },
    areaServed: { '@type': 'City', name: company.address.addressLocality },
    audience: {
      '@type': 'Audience',
      audienceType: 'AI初学者、企业管理者与业务骨干',
    },
  },
  {
    '@type': 'Service',
    '@id': `${siteUrl}/services#consulting`,
    name: '工厂与电商企业AI业务梳理咨询',
    serviceType: '企业AI业务梳理咨询',
    description: serviceSummaries.consulting,
    url: `${siteUrl}/services#enterprise-consulting`,
    provider: { '@id': organizationId },
    areaServed: company.regions.map((name) => ({ '@type': 'Place', name })),
    audience: {
      '@type': 'BusinessAudience',
      audienceType: '有真实业务流程、负责人和改善目标的工厂与电商企业',
    },
  },
  {
    '@type': 'Service',
    '@id': `${siteUrl}/partners#service`,
    name: '协会商会AI会议合作',
    serviceType: '协会商会AI会议与培训合作',
    description: serviceSummaries.partners,
    url: `${siteUrl}/partners`,
    provider: { '@id': organizationId },
    areaServed: company.regions.map((name) => ({ '@type': 'Place', name })),
    audience: {
      '@type': 'BusinessAudience',
      audienceType: '协会、商会、园区及其会员企业',
    },
  },
];

const website = {
  '@type': 'WebSite',
  '@id': websiteId,
  name: company.name,
  url: siteUrl,
  inLanguage: 'zh-CN',
  publisher: { '@id': organizationId },
  dateModified: siteContentUpdatedAt,
  mainEntity: primaryServices.map((service) => ({ '@id': service['@id'] })),
};

// Use the same entity IDs as the JSON-LD on the public pages.
function contentEntity(path: string) {
  if (path.startsWith('/founders/')) return ['ProfilePage', 'profile'];
  if (path.startsWith('/news/')) return ['Article', 'page'];
  if (
    path.startsWith('/knowledge/') ||
    path.startsWith('/evidence/cases/') ||
    path === '/fde'
  ) {
    return ['Article', 'article'];
  }
  if (path.startsWith('/events/') || path.startsWith('/library/'))
    return ['Article', 'content'];
  if (path === '/knowledge') return ['CollectionPage', 'content'];
  if (path === '/answers') return ['FAQPage', 'faq'];
  if (path === '/about') return ['AboutPage', 'page'];
  if (path === '/brand') return ['WebPage', 'page'];
  if (path === '/privacy' || path === '/editorial-policy')
    return ['WebPage', 'policy'];
  return ['WebPage', 'content'];
}

export function contentIdentity(item: SiteContentItem) {
  const [type, fragment] = contentEntity(item.path);
  const url = absoluteUrl(item.path);
  return {
    type,
    id: `${url}#${fragment}`,
    url,
    authorId: item.author ? absoluteUrl(item.author.path) : organizationId,
    publisherId: organizationId,
    dateModified: item.updatedAt,
  };
}

function graphEntry(item: SiteContentItem) {
  const { type, id, url, authorId, publisherId, dateModified } =
    contentIdentity(item);
  const source = item.citation;
  return {
    '@type': type,
    '@id': id,
    name: item.title,
    ...(type === 'Article' && {
      headline: item.version ? item.title.split('｜')[0] : item.title,
      mainEntityOfPage: url,
    }),
    ...(type === 'ProfilePage' && { mainEntity: { '@id': `${url}#person` } }),
    abstract: item.summary,
    url,
    genre: item.kind,
    inLanguage: 'zh-CN',
    version: item.version,
    dateModified,
    author: item.author
      ? { '@type': 'Person', '@id': authorId, name: item.author.name }
      : { '@id': authorId },
    publisher: { '@id': publisherId },
    citation: source && {
      '@type': 'Article',
      headline: source.title,
      url: source.url,
      datePublished: source.datePublished,
      publisher: { '@type': 'Organization', name: source.publisher },
    },
  };
}

export function buildSiteGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [organization, website, ...primaryServices],
  };
}

export function buildKnowledgeGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...buildSiteGraph()['@graph'],
      ...people,
      ...methods,
      {
        '@type': 'CollectionPage',
        '@id': absoluteUrl('/api/content-index#catalog'),
        name: '蓝旗鱼科技内容目录',
        url: absoluteUrl('/api/content-index'),
        inLanguage: 'zh-CN',
        dateModified: siteContentUpdatedAt,
        publisher: { '@id': organizationId },
        hasPart: siteContent.map(graphEntry),
      },
    ],
  };
}
