import type { Metadata } from 'next';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import {
  KnowledgeBrowser,
  type LibraryEntry,
} from '@/components/knowledge-browser';
import { StructuredData, breadcrumbList } from '@/components/structured-data';
import Link from '@/components/safe-link';
import { SiteFooter, SiteHeader } from '@/components/site-shell';
import { absoluteUrl, organizationId, websiteId } from '@/lib/knowledge-graph';
import './library.css';

const title = 'AI 实战知识库';
const description =
  '蓝旗鱼科技整理刘向（大向）的 AI 生产系统理论、Codex 与 Obsidian 个人知识库、深圳线下培训、工厂与电商 AI 咨询、协会商会合作，以及 FDE 项目方法与工具。';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/knowledge' },
  openGraph: {
    title: `${title}｜蓝旗鱼科技`,
    description,
    url: '/knowledge',
    siteName: '蓝旗鱼科技',
    locale: 'zh_CN',
    type: 'website',
    images: ['/world/enterprise-factory-ecommerce-v1.webp'],
  },
};

const entries: LibraryEntry[] = [
  {
    topic: '理论研究',
    title: '大向未来AI生产系统理论',
    summary:
      '工厂临时接到一笔加单，谁来承诺交期？从这笔模拟订单出发，看员工怎样带走经验，团队怎样把工作交给下一个人。',
    href: '/library/daxiang-ai-production-system.html',
    feature: { byline: '刘向（大向）', version: 'V0.3' },
    keywords:
      'PAPS CAPS AKGS A2A AI 团队 个人 AI 生产系统 公司 AI 生产系统 智能体 授权协同',
  },
  {
    topic: '个人成长',
    title: '怎样搭建个人 AI 知识库？',
    summary:
      '安装 Codex 和 Obsidian，整理过往项目和笔记，再用 Skills 查资料、做复盘、写行动计划。',
    href: '/services/personal-knowledge',
    keywords: '个人知识库 Codex + Obsidian',
  },
  {
    topic: '线下培训',
    title: '深圳线下 AI 实战课学什么？',
    summary:
      '从第一次使用 Codex 开始，现场练习 AI 出图、修改文案、调用 Skills 和整理个人知识库。',
    href: '/training',
    keywords: '深圳 AI 培训 课程 入门',
  },
  {
    topic: '工厂与电商',
    title: '企业 AI 咨询从哪里开始？',
    summary:
      '选一笔最近的异常订单，找出在哪一步卡住、谁在处理、还缺哪些记录，再判断哪里值得试用 AI。',
    href: '/solutions',
    keywords: '企业 AI 业务梳理 工厂与电商 工厂咨询 电商咨询',
  },
  {
    topic: '协会商会',
    title: '怎么策划一场行业 AI 活动？',
    summary:
      '先了解会员所在行业和想解决的问题，再选主题演讲、专题培训、圆桌对谈或共创工作坊。',
    href: '/partners',
    keywords: '协会 商会 会议合作 园区',
  },
  {
    topic: '工具模板',
    title: 'AI 项目决策评分器',
    summary: '按项目条件逐项打分，查看应继续、调整、暂缓或停止的初步建议。',
    href: '/tools/project-decision-scorer',
  },
  {
    topic: '个人成长',
    title: '孙宇晨访谈—大向人生指南',
    summary:
      '跟着访谈手册做记录，用 AI 比较备选方案，再把决定写进可以回顾的行动模板。',
    href: '/library/daxiang-life-guide.html',
  },
  {
    topic: '线下培训',
    title: '往期课程和沙龙现场',
    summary: '按活动查看培训主题、举办城市和现场照片。',
    href: '/events',
  },
  {
    topic: '协会商会',
    title: '开平青企大课堂如何讲 AI 商业化？',
    summary:
      '开平市青年企业家联合会专题课回顾，刘向与郭斌分别从商业实践和技术实施讲解企业 FDE。',
    href: '/news/kaiping-2026',
    keywords: '江门',
  },
  {
    topic: '协会商会',
    title: 'AGIC 2026 现场分享了什么？',
    summary:
      '据深圳市人工智能产业协会报道，刘向在会上分享了企业知识治理和智能体的应用。',
    href: '/news/agic-2026',
  },
  {
    topic: '工厂与电商',
    title: '制造与供应链如何开始 AI 落地？',
    summary:
      '从返工、交期或报价异常中挑一件，核对原始单据，明确谁能判断、谁来处理。',
    href: '/solutions/manufacturing-supply-chain',
    keywords: '工厂',
  },
  {
    topic: '工厂与电商',
    title: '跨境电商先做什么 AI 场景？',
    summary:
      '从询盘跟进和退货分析中，优先选出订单记录完整、损失可以估算的一项。',
    href: '/solutions/cross-border-ecommerce',
  },
  {
    topic: '工厂与电商',
    title: 'AI 如何减少销售线索流失？',
    summary:
      '把客户提问、上次回复、下一步跟进和处理结果连在一起，方便销售接手。',
    href: '/solutions/customer-service-sales',
  },
  {
    topic: '工厂与电商',
    title: '报价、退货和询盘如何做试点？',
    summary: '四份脱敏项目摘要，分别说明业务问题、拟采用的方法和验收指标。',
    href: '/evidence/cases',
    keywords: '案例',
  },
  {
    topic: '项目决策',
    title: 'FDE 是什么？',
    summary:
      '工程师进入业务现场，和使用者一起梳理问题、开发、上线，再看团队能否持续使用。',
    href: '/fde',
    keywords: 'Forward Deployed Engineering',
  },
  {
    topic: '项目决策',
    title: '什么企业适合 FDE？',
    summary: '先看问题造成的损失、可用数据和负责人，再确认试点范围与结果要求。',
    href: '/knowledge/fde-readiness',
  },
  {
    topic: '项目决策',
    title: 'FDE 与咨询、外包有什么区别？',
    summary:
      '咨询侧重给建议，外包按约定交付功能，FDE 还要参与现场实施和系统交接。',
    href: '/knowledge/fde-vs-consulting-outsourcing',
  },
  {
    topic: '项目决策',
    title: 'AI 培训与 AI 落地有什么区别？',
    summary:
      '培训看员工能否掌握方法，企业实施还要看工作流程和业务结果有没有改善。',
    href: '/knowledge/training-vs-delivery',
  },
  {
    topic: '项目决策',
    title: '通用 SaaS 与 FDE 怎么选？',
    summary: '常见流程先试标准软件。若关键问题需要跨系统协作，再评估定制实施。',
    href: '/knowledge/general-saas-vs-fde',
  },
  {
    topic: '项目决策',
    title: '企业如何选择第一个 AI 项目？',
    summary: '先试一件损失可估算、能拿到数据、有人负责、结果容易核对的事。',
    href: '/knowledge/how-to-choose-ai-project',
  },
  {
    topic: '项目决策',
    title: '企业如何选择 FDE 服务商？',
    summary:
      '询问对方怎样诊断现场问题、验证案例，项目结束后哪些资料和权限会交给企业。',
    href: '/knowledge/how-to-choose-fde-provider',
  },
  {
    topic: '项目决策',
    title: '企业 AI 项目为什么失败？',
    summary:
      '检查问题的实际代价、数据真实性、责任分工，以及员工是否愿意持续使用。',
    href: '/knowledge/why-ai-projects-fail',
  },
  {
    topic: '项目决策',
    title: 'PoC 和 MVD 有什么区别？',
    summary:
      'PoC 验证技术能否做到，MVD 让真实使用者在一小段工作流程中检验效果。',
    href: '/knowledge/poc-vs-mvd',
  },
  {
    topic: '项目决策',
    title: '企业 AI 项目如何计算价值与 ROI？',
    summary:
      '先估算原有损失，分清哪些改善来自这个项目，再计入开发、运行和维护成本。',
    href: '/knowledge/ai-project-value-roi',
    keywords: '投入 回报 投资回报率',
  },
  {
    topic: '项目决策',
    title: '企业如何管理 AI 项目组合？',
    summary:
      '用相同标准给多个项目排序，分期投入，提前约定何时继续、调整或停止。',
    href: '/knowledge/ai-project-portfolio',
  },
  {
    topic: '落地实施',
    title: '企业 AI 业务诊断怎么做？',
    summary:
      '还原一次业务异常的经过，核对损失、过程记录和责任人，再划定试点范围。',
    href: '/knowledge/ai-business-diagnostic',
  },
  {
    topic: '落地实施',
    title: '企业 AI 现场诊断的五张地图是什么？',
    summary: '分别画出问题、流程、数据、责任和风险，检查试点还缺哪些条件。',
    href: '/knowledge/five-maps-method',
  },
  {
    topic: '落地实施',
    title: 'RAG 与 Agent 怎么选？',
    summary:
      '需要查资料并给出依据，可以先用 RAG。需要调用工具执行动作，再评估智能体。',
    href: '/knowledge/rag-vs-agent',
  },
  {
    topic: '落地实施',
    title: '如何设计最小可行部署 MVD？',
    summary: '选定一个结果、一段流程和一组真实数据，写清人工审核的位置。',
    href: '/knowledge/mvd-design',
  },
  {
    topic: '落地实施',
    title: '企业 AI 项目如何建立业务基线？',
    summary: '在上线前确定按什么单位、取哪个时间段和哪些样本，方便上线后复算。',
    href: '/knowledge/ai-project-baseline',
  },
  {
    topic: '落地实施',
    title: '企业 AI 项目如何建立评估集？',
    summary: '保留真实任务、期望答案和评分规则，每次改动后用同一组题复查。',
    href: '/knowledge/evaluation-set',
  },
  {
    topic: '落地实施',
    title: '企业数据进入大模型前要检查什么？',
    summary: '核对使用目的、数据类别、访问权限和服务商的日志保留与删除方式。',
    href: '/knowledge/enterprise-ai-data-security',
    keywords: '数据安全 隐私',
  },
  {
    topic: '落地实施',
    title: '企业 AI 项目如何划分人机边界？',
    summary:
      '把读取、起草、建议、写入和执行分开，逐项明确审批人和异常处理方式。',
    href: '/knowledge/human-ai-boundary',
  },
  {
    topic: '落地实施',
    title: '企业 AI 系统需要哪些生产护栏？',
    summary: '把权限、人工复核、拒绝执行、监控和回退机制落实到每个关键操作。',
    href: '/knowledge/production-guardrails',
  },
  {
    topic: '落地实施',
    title: '企业 AI 项目如何做生产验收？',
    summary:
      '同时核对业务结果、任务质量、系统运行、风险记录、实际使用和交接情况。',
    href: '/knowledge/production-acceptance',
  },
  {
    topic: '落地实施',
    title: '企业 AI 项目如何衡量 TTV？',
    summary: '从项目启动算到真实使用者第一次获得能核实的业务价值。',
    href: '/knowledge/time-to-value',
  },
  {
    topic: '落地实施',
    title: '企业 AI 项目如何推动采用与交接？',
    summary: '将系统纳入日常工作，明确维护人，并在上线后第 30、60、90 天复查。',
    href: '/knowledge/adoption-handover',
  },
  {
    topic: '工具模板',
    title: 'FDE 适配度评估',
    summary: '回答 12 个问题，看看企业是否具备开展 FDE 试点的条件。',
    href: '/diagnostic',
  },
  {
    topic: '工具模板',
    title: '五张地图诊断模板',
    summary: '按问题、流程、数据、责任和风险记录现场情况，梳理缺失的信息。',
    href: '/tools/five-maps',
  },
  {
    topic: '工具模板',
    title: 'MVD 设计器',
    summary: '把试点问题、数据、人机分工和验收条件整理成一页草案。',
    href: '/tools/mvd-designer',
  },
  {
    topic: '工具模板',
    title: '企业 AI 生产验收清单',
    summary: '按 28 项清单检查上线条件，支持下载 CSV。',
    href: '/tools/production-acceptance-checklist',
  },
  {
    topic: '工具模板',
    title: '30/60/90 天复查工具',
    summary: '按上线阶段核实使用、业务结果和交接情况，生成阶段复查报告。',
    href: '/tools/30-60-90-review',
  },
  {
    topic: '理论研究',
    title: '如何持续测量 FDE 的 GEO 可见度？',
    summary:
      '用固定的基准问题反复查询，记录 AI 回答中提到的品牌、引用的来源和表述的准确性。',
    href: '/research/fde-query-benchmark',
  },
];

const schema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': absoluteUrl('/knowledge#content'),
  name: title,
  description,
  url: absoluteUrl('/knowledge'),
  inLanguage: 'zh-CN',
  publisher: { '@id': organizationId },
  isPartOf: { '@id': websiteId },
  breadcrumb: breadcrumbList([
    { name: '首页', path: '/' },
    { name: title, path: '/knowledge' },
  ]),
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: entries.length,
    itemListElement: entries.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entry.title,
      url: absoluteUrl(entry.href),
    })),
  },
};

export default function Knowledge() {
  return (
    <>
      <SiteHeader />
      <main className="knowledge-library">
        <StructuredData data={schema} />
        <KnowledgeBrowser entries={entries} title={title} />
        <div className="library-end">
          <Link href="/contact">
            向蓝旗鱼提问 <ArrowUpRight size={18} aria-hidden />
          </Link>
          <Link href="#main-content">
            返回顶部 <ArrowUp size={18} aria-hidden />
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
