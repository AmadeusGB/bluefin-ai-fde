import { TidalScene } from '@/components/world/tidal-scene';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowUpRight,
  BookOpen,
  Factory,
  GraduationCap,
  Mic2,
  Plus,
} from 'lucide-react';
import {
  ServiceContact,
  ServiceIntro,
  ServiceSteps,
} from '@/components/service-detail';
import { WorldShell } from '@/components/world/shell';
import { shareCard } from '@/lib/share-card';
import { serviceQuestions } from '@/lib/public-copy';

export const metadata: Metadata = {
  title: '服务总览与工厂、电商企业 AI 咨询',
  description:
    '蓝旗鱼科技提供 Codex + Obsidian 个人知识库搭建、深圳线下 AI 实战培训、工厂与电商企业 AI 业务梳理咨询、协会商会 AI 会议合作。了解如何选择服务、准备资料和评估试点。',
  alternates: { canonical: '/services' },
  openGraph: shareCard(
    '/services',
    '/world/enterprise-factory-ecommerce-v1.webp',
    '工厂生产与电商仓储场景示意',
  ),
};

const services = [
  {
    icon: BookOpen,
    title: '个人知识库',
    detail: '装好 Codex 和 Obsidian，学会用自己的笔记做复盘。',
    href: '/services/personal-knowledge',
  },
  {
    icon: GraduationCap,
    title: '深圳线下培训',
    detail: '从 AI 出图到工作流程，带着一件任务来课堂实操。',
    href: '/training',
  },
  {
    icon: Factory,
    title: '企业 AI 咨询',
    detail: '梳理工厂或电商业务，找出最值得先试的一个环节。',
    href: '#enterprise-consulting',
  },
  {
    icon: Mic2,
    title: '商协会会议合作',
    detail: '围绕会员企业的问题，一起定主题、选形式、排议程。',
    href: '/partners',
  },
];

const examples = [
  {
    label: '工厂 · 交期管理',
    title: '一张订单晚了，卡在哪一步？',
    body: '把订单承诺日期、到料记录和生产进度对在一起。AI 标出时间冲突和缺失的记录，跟单员再和车间核实，决定是否调整交期。',
    metric: '核对一单要多久，还有多少次漏报？',
    href: '/solutions/manufacturing-supply-chain',
    action: '查看制造与供应链方案',
  },
  {
    label: '电商 · 退货分析',
    title: '同一款商品，为什么反复退货？',
    body: '把售后留言和订单、商品规格关联起来。AI 按尺码、描述偏差、物流破损等原因归类，运营人员抽查原文，再决定改详情页还是查库存。',
    metric: '归类是否准确，复核要花多少时间？',
    href: '/solutions/cross-border-ecommerce',
    action: '查看跨境电商方案',
  },
];

const steps = [
  [
    '一起走一遍现有流程',
    '请经手人用一笔脱敏订单演示，标出查资料、重复录入和等待确认的环节。',
  ],
  [
    '决定先改哪一步',
    '对照发生频率、耗时和出错代价，判断调整流程、做岗位内训或用现成工具能否解决。',
  ],
  [
    '确定如何验证',
    '需要定制开发时，再讨论 FDE 现场实施。用同一批样本比较试点前后的耗时和差错，先约定由谁复核、什么情况下停止。',
  ],
] as const;

export default function Page() {
  return (
    <WorldShell>
      <div className="service-detail">
        <header className="offer-overview ocean-intro">
          <TidalScene kind="loop" />
          <p className="offer-kicker">蓝旗鱼科技 · 服务总览</p>
          <h1 className="offer-title">你想用 AI 解决什么问题？</h1>
        </header>
        <nav className="offer-directory" aria-label="四项服务">
          {services.map(({ icon: Icon, title, detail, href }) => (
            <Link key={href} href={href}>
              <Icon aria-hidden size={26} />
              <ArrowUpRight aria-hidden size={21} />
              <strong>{title}</strong>
              <span>{detail}</span>
            </Link>
          ))}
        </nav>
        <ServiceIntro
          id="enterprise-consulting"
          label="企业 AI 业务梳理咨询"
          title={
            <>
              工厂和电商，
              <br />
              从哪一步用 AI？
            </>
          }
          description="蓝旗鱼科技与业务负责人一起梳理订单、生产、客服和售后的日常工作，找到反复耗时或容易出错的环节，判断哪些适合用 AI，哪些需要先改流程。"
          image="/world/enterprise-factory-ecommerce-v1.webp"
          alt="工厂生产线与电商仓库拣货打包场景示意"
          action={{ title: '提交企业咨询需求', href: '/apply' }}
          secondary={{ title: '做 12 项自测', href: '/diagnostic' }}
        />
        <section className="offer-pair" aria-label="工厂和电商咨询场景示例">
          {examples.map((item) => (
            <article key={item.href}>
              <p className="offer-kicker">{item.label}示例</p>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <p className="offer-metric">
                <strong>试点时看什么</strong>
                {item.metric}
              </p>
              <Link href={item.href} className="offer-link">
                {item.action}
                <ArrowUpRight aria-hidden size={18} />
              </Link>
            </article>
          ))}
        </section>
        <ServiceSteps label="咨询流程" title="先把一笔业务讲清楚" steps={steps}>
          <Link className="offer-link" href="/solutions">
            浏览更多行业方案
            <ArrowUpRight aria-hidden size={18} />
          </Link>
          <Link className="offer-link" href="/fde">
            了解 FDE 现场实施
            <ArrowUpRight aria-hidden size={18} />
          </Link>
        </ServiceSteps>
        <section className="offer-section offer-split">
          <div>
            <p className="offer-kicker">常见问题</p>
            <h2 className="offer-subtitle">咨询前，你可能想知道</h2>
            <Link className="offer-link" href="/events">
              往期课程与活动
              <ArrowUpRight aria-hidden size={18} />
            </Link>
          </div>
          <div className="offer-questions">
            {serviceQuestions.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus aria-hidden size={21} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <ServiceContact title="先聊一件最费时间的事">
          告诉我们你在哪个行业、谁每天做这件事，以及现在怎么做。初次沟通只需描述流程，请保留好客户信息和原始业务数据。
        </ServiceContact>
      </div>
    </WorldShell>
  );
}
