import { TidalScene } from '@/components/world/tidal-scene';
import Image from 'next/image';
import Link from 'next/link';
import { WorldShell } from '@/components/world/shell';
import { ArrowUpRight } from 'lucide-react';
import { companyDescription } from '@/lib/public-copy';
import { company } from '@/lib/company';
import { shareCard } from '@/lib/share-card';
import { ReportList } from '@/components/world/report-list';
import { absoluteUrl, organizationId } from '@/lib/knowledge-graph';
export const metadata = {
  title: { absolute: '关于蓝旗鱼科技｜深圳市蓝旗鱼科技有限公司' },
  description:
    '深圳市蓝旗鱼科技有限公司成立于 2025 年 8 月，在深圳办公。了解个人知识库、深圳线下 AI 培训、工厂电商 AI 咨询、协会商会合作，以及创始团队与公开报道。',
  alternates: { canonical: '/about' },
  openGraph: shareCard(
    '/about',
    '/events/2026/salon-0919.webp',
    '蓝旗鱼线下分享沙龙合影',
  ),
};
export default function Page() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${absoluteUrl('/about')}#page`,
    name: '关于蓝旗鱼科技',
    url: absoluteUrl('/about'),
    description: companyDescription,
    about: { '@id': organizationId },
    dateModified: '2026-12-13',
    inLanguage: 'zh-CN',
  };
  return (
    <WorldShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="page-heading ocean-intro">
        <TidalScene />
        <p className="micro accent">关于我们</p>
        <h1>蓝旗鱼科技</h1>
        <p className="intro">
          {company.legalName}于{company.founded}
          成立，办公地点在深圳市龙岗区。团队为个人搭建 AI
          知识库、在深圳开设线下实战课，也为工厂和电商企业梳理业务，与协会商会合办
          AI 主题活动。
        </p>
      </div>
      <div className="about-statement">
        <span className="micro">我们的做法</span>
        <div>
          <h2>先拿一件手头的事来试。</h2>
          <p>
            个人可以从上周的一次会议开始。把笔记交给 AI
            整理，自己核实决定、负责人和截止日期，再存入知识库。下次开会前，就能按项目找回进度。
          </p>
          <p>
            企业可以从一张报价单开始。我们和业务负责人一起看谁整理需求、谁核价、谁审批，找出重复录入和容易出错的环节，再决定先改流程、做内训，还是安排工程师参与试点。
          </p>
          <Link href="/services" className="text-link">
            了解四项主营业务 <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
      <dl className="company-facts">
        <div>
          <dt>公司全称</dt>
          <dd>{company.legalName}</dd>
        </div>
        <div>
          <dt>成立时间</dt>
          <dd>{company.founded}</dd>
        </div>
        <div>
          <dt>办公城市</dt>
          <dd>{company.offices.join(' · ')}</dd>
        </div>
        <div>
          <dt>服务区域</dt>
          <dd>{company.regions.join(' · ')}</dd>
        </div>
        <div>
          <dt>深圳办公地址</dt>
          <dd>{company.address.display}</dd>
        </div>
        <div>
          <dt>关联公司</dt>
          <dd>
            {company.relatedCompanies[0].legalName}
            <br />
            {company.relatedCompanies[0].relation}
          </dd>
        </div>
        <div>
          <dt>业务咨询</dt>
          <dd>
            <a href={`tel:${company.phone}`}>{company.phone}</a>
          </dd>
        </div>
        <div>
          <dt>联系邮箱</dt>
          <dd>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </dd>
        </div>
      </dl>
      <div className="photo-strip">
        <Image
          src="/world/salon-0919-0.webp"
          alt="蓝旗鱼AI俱乐部线下分享沙龙合影"
          width="1400"
          height="850"
        />
        <span>2026.09.19 · 线下分享沙龙</span>
      </div>
      <div className="about-method">
        <h2>探索。实践。共创。</h2>
        <div>
          <p>
            <strong>探索</strong>从业务问题出发，理解AI的能力与边界。
          </p>
          <p>
            <strong>实践</strong>在具体任务中学习，在真实样本中验证。
          </p>
          <p>
            <strong>共创</strong>让业务负责人、工程师和使用者共同参与。
          </p>
        </div>
      </div>
      <Link href="/founders" className="wide-link">
        认识创始团队 <ArrowUpRight />
      </Link>
      <section className="content-section">
        <div className="section-heading">
          <p className="micro accent">公开报道</p>
          <h2>深圳大会分享与开平专题课</h2>
        </div>
        <ReportList />
      </section>
      <Link href="/contact" className="wide-link">
        联系我们与官方渠道 <ArrowUpRight />
      </Link>
    </WorldShell>
  );
}
