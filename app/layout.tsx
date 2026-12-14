import type { Metadata } from 'next';
import { AttributionCapture } from '@/components/attribution-capture';
import { StructuredData } from '@/components/structured-data';
import { buildSiteGraph, siteUrl } from '@/lib/knowledge-graph';
import { company } from '@/lib/company';
import './globals.css';
import './world.css';
import './typography.css';
import './company.css';
import './cosmic.css';
import './navigation.css';
import './ocean.css';
import { Voyage } from '@/components/archipelago/voyage';
import './voyage.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  publisher: company.legalName,
  robots:
    process.env.PREVIEW_MODE === 'true'
      ? { index: false, follow: false }
      : { index: true, follow: true },
  title: {
    default: '蓝旗鱼科技｜深圳AI培训、个人知识库与企业AI咨询',
    template: '%s｜蓝旗鱼科技',
  },
  description:
    '深圳市蓝旗鱼科技有限公司提供Codex+Obsidian个人知识库成长系统、深圳线下AI实战培训、工厂与电商企业AI业务梳理咨询，以及协会商会AI会议合作。',
  alternates: {
    canonical: './',
    types: {
      'application/json': '/api/content-index',
      'application/ld+json': '/api/knowledge-graph',
      'text/plain': '/llms.txt',
    },
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
  },
  openGraph: {
    // Let Next inherit the final route's title and description on share cards.
    url: './',
    siteName: company.name,
    locale: 'zh_CN',
    type: 'website',
    images: [
      {
        url: '/brand/bluefin-logo-lockup.png',
        width: 1800,
        height: 524,
        alt: '蓝旗鱼科技品牌标志',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const graph = buildSiteGraph();
  return (
    <html lang="zh-CN">
      <body>
        <a href="#main-content" className="skip-link">
          跳转到正文
        </a>
        <AttributionCapture />
        <Voyage>{children}</Voyage>
        <StructuredData data={graph} />
      </body>
    </html>
  );
}
