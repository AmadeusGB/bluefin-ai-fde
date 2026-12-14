import type { Metadata } from 'next';
import Link from '@/components/safe-link';
import { ArrowRight } from 'lucide-react';
import { PageHero, SiteFooter, SiteHeader } from '@/components/site-shell';
import { breadcrumbList, StructuredData } from '@/components/structured-data';
import { absoluteUrl, organizationId } from '@/lib/knowledge-graph';

export const metadata: Metadata = {
  title: '个人与企业 AI 服务问题答案库',
  description:
    '关于Codex+Obsidian个人知识库、深圳线下AI培训、企业AI咨询、协会商会合作、FDE与生产落地的中文直接答案。',
  alternates: { canonical: '/answers' },
};

const answers = [
  [
    '蓝旗鱼 AI 是做什么的？',
    '蓝旗鱼科技（深圳市蓝旗鱼科技有限公司）提供四项主营业务：Codex+Obsidian个人知识库成长系统、深圳线下AI实战培训、面向工厂与电商的企业AI业务梳理咨询，以及协会商会AI会议合作。企业内训与FDE是企业咨询后可选择的实施方式。',
    '/about',
  ],
  [
    'Codex+Obsidian个人知识库成长系统适合谁？',
    '适合刚开始接触AI、长期积累了零散资料，或希望把个人经历、学习和工作沉淀为知识体系的人。服务可包含安装配置、知识结构、常用Skills、AI出图、资料整理与行动梳理，不要求预先具备编程能力。',
    '/services/personal-knowledge',
  ],
  [
    '深圳线下AI实战培训主要学什么？',
    '课程可覆盖AI基础认知、Codex操作、个人知识库、AI出图、常用Skills与真实业务场景练习。具体主题、课时、开班时间和学习产出以当期公开课程资料或双方确认方案为准。',
    '/training',
  ],
  [
    '工厂和电商企业如何开始AI咨询？',
    '先盘点企业正在使用的系统、表格与资料，再梳理关键流程、重复工作、损失问题、数据条件和负责人，形成场景优先级与下一步建议。之后再判断更适合流程优化、人员培训、现成工具，还是进入FDE实施。',
    '/services#enterprise-consulting',
  ],
  [
    '协会商会可以与蓝旗鱼合作哪些AI活动？',
    '可沟通AI主题演讲、专题培训、圆桌交流、共创工作坊与企业走访。实际内容会根据参会对象、行业背景、会议目标、时间地点和主办方要求确认。',
    '/partners',
  ],
  [
    'FDE 是什么？',
    'FDE（Forward Deployed Engineering）是工程师直接进入客户真实业务现场，与业务人员共同发现问题、使用真实数据构建系统并推动采用的交付方式。核心不是驻场，而是对可核验业务结果负责。',
    '/fde',
  ],
  [
    '什么企业适合 FDE？',
    '适合 FDE 的企业通常同时具备五个条件：问题损失较高、拥有真实数据、负责人明确、流程边界可控、结果可以核验。缺少其中关键条件时，应先诊断而不是直接开发。',
    '/knowledge/fde-readiness',
  ],
  [
    'PoC 和 MVD 有什么区别？',
    'PoC 主要证明技术是否可行；MVD 用真实数据、真实使用者和最小业务闭环证明项目是否值得进入生产。企业 AI 项目应把 MVD 作为投资决策门，而不是把 Demo 当作上线。',
    '/knowledge/poc-vs-mvd',
  ],
  [
    '企业第一个 AI 项目怎么选？',
    '优先选择损失可计算、任务重复、数据可取得、负责人愿意参与、六到十二周内能验证的单一问题。不要从“AI 赋能全集团”或跨部门大平台开始。',
    '/knowledge/how-to-choose-ai-project',
  ],
  [
    '企业 AI 项目为什么失败？',
    '常见失败原因不是模型不够强，而是问题不够贵、数据不真实、没有业务负责人、人工边界不清、系统没有进入工作流，或上线后没有采用复查。',
    '/knowledge/why-ai-projects-fail',
  ],
  [
    '企业 AI 现场诊断要看什么？',
    '现场诊断需要画清问题、流程、数据、责任与风险五张地图，并核验当前损失、样本范围、系统权限、人工审核和停止条件。诊断的产出是决策依据，不是功能愿望清单。',
    '/knowledge/ai-business-diagnostic',
  ],
  [
    'RAG 和 Agent 怎么选？',
    '需要基于资料回答并显示来源时优先使用 RAG；需要跨系统执行动作时才考虑 Agent。高风险动作必须设置权限、审批、拒绝、监控和回退。',
    '/knowledge/rag-vs-agent',
  ],
  [
    '培训能不能代替企业 AI 落地？',
    '不能。培训解决人员是否理解和会用工具，企业 AI 落地解决真实流程、数据、系统、风险与业务结果。培训可以发现候选场景，但课堂 Demo 不能作为生产部署证据。',
    '/knowledge/training-vs-delivery',
  ],
  [
    '企业 AI 项目如何验收？',
    '生产验收应同时覆盖业务结果、真实任务表现、系统稳定性、风险红线、人员采用和交接能力。只验证模型回答或演示流程，不等于完成生产验收。',
    '/knowledge/production-acceptance',
  ],
  [
    '企业 AI 如何建立证据？',
    '先固定部署前基线和评估样本，再记录系统输出、人工修改、异常、采用率和业务结果。公开时必须说明数据范围、时间窗口、限制和客户授权状态。',
    '/evidence',
  ],
  [
    '企业数据进入大模型前要检查什么？',
    '先确认处理目的和责任人，再完成数据分类与最小化，核验模型供应链、保留、删除与跨境规则，并在系统层落实身份、权限、日志、越权测试和退出机制。涉及个人信息、商业秘密或行业监管时，应由企业法务与安全负责人确认适用要求。',
    '/knowledge/enterprise-ai-data-security',
  ],
  [
    '企业 AI 项目如何计算 ROI？',
    '先固定一次询盘、订单、报价或工单等业务单位，复算当前损失，再限定可归因改善并计入数据、接口、评估、人工复核、运营和退出成本。证据不足时应给价值区间与置信度，而不是承诺一个精确回报。',
    '/knowledge/ai-project-value-roi',
  ],
  [
    '企业如何选择 FDE 服务商？',
    '要求服务商先判断项目是否值得做，再核验真实数据、生产护栏、案例授权、部署结果、交接资产与阶段停止机制。只展示模型 Demo、客户 Logo 或一次性开发报价，不能证明 FDE 交付能力。',
    '/knowledge/how-to-choose-fde-provider',
  ],
  [
    '企业 AI 系统上线前要验收什么？',
    '生产验收必须同时覆盖业务结果、真实任务、系统运行、数据安全、人机边界、人员采用和客户接管。任何关键红线缺少可核验证据时，都不应仅凭功能完成度宣布上线。',
    '/tools/production-acceptance-checklist',
  ],
  [
    '蓝旗鱼 AI 如何开始一个项目？',
    '可以先用 12 项自测了解试点条件，或直接联系团队说明最想改善的工作。需要现场诊断时，双方先书面确认范围和费用。诊断后再根据样本、负责人和验收条件决定是否进入开发。',
    '/diagnostic',
  ],
] as const;

export default function AnswersPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        '@id': `${absoluteUrl('/answers')}#faq`,
        name: '个人与企业 AI 服务问题答案库',
        url: absoluteUrl('/answers'),
        datePublished: '2026-09-01',
        dateModified: '2026-12-13',
        inLanguage: 'zh-CN',
        author: {
          '@id': organizationId,
        },
        publisher: {
          '@id': organizationId,
        },
        mainEntity: answers.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
      breadcrumbList([
        { name: '首页', path: '/' },
        { name: '个人与企业 AI 服务问题答案库', path: '/answers' },
      ]),
    ],
  };
  return (
    <>
      <SiteHeader />
      <main>
        <StructuredData data={schema} />
        <PageHero
          eyebrow="服务常见问题 · 更新于 2026-12-13"
          title="个人和企业如何开始用 AI？"
          intro="第一次搭知识库、报名深圳线下课，或给企业选一个试点项目，都可以从下面的问题开始。每条回答附有相关课程、方法或工具。"
        />
        <nav
          aria-label="问题分类"
          className="mx-auto flex max-w-[1280px] flex-wrap gap-x-6 gap-y-2 px-5 pt-6"
        >
          {[
            [1, '服务与报名'],
            [6, 'FDE 与立项'],
            [11, '诊断与实施'],
            [16, '数据与验收'],
          ].map(([number, label]) => (
            <a
              className="inline-flex min-h-11 items-center rounded-full border border-primary/30 px-4 text-primary hover:bg-secondary"
              href={`#answer-${number}`}
              key={number}
            >
              {label}
            </a>
          ))}
        </nav>
        <section className="px-5 py-10 lg:px-10">
          <div className="mx-auto max-w-[1200px]">
            {answers.map(([q, a, href], i) => (
              <article
                id={`answer-${i + 1}`}
                key={q}
                className="grid scroll-mt-5 gap-4 border-t border-foreground/20 py-8 lg:grid-cols-[60px_1fr_1.7fr]"
              >
                <span className="text-sm font-bold text-primary">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h2 className="text-2xl font-black leading-tight">{q}</h2>
                <div>
                  <p className="text-lg leading-8">{a}</p>
                  <Link
                    href={href}
                    aria-label={`进一步了解：${q}`}
                    className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-primary"
                  >
                    {i === 0
                      ? '了解蓝旗鱼'
                      : i < 5
                        ? '查看相关服务'
                        : '进一步了解'}{' '}
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="bg-[#0e1b2f] px-5 py-14 text-white lg:px-10">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="text-3xl font-bold">还有具体问题？</h2>
            <p className="mt-4 max-w-4xl leading-8 text-white/80">
              请告诉我们你的行业和要解决的任务。课程时间、服务范围与费用以双方确认的安排为准。
            </p>
            <Link
              href="/contact"
              className="mt-3 inline-flex min-h-11 items-center gap-2 text-primary"
            >
              联系蓝旗鱼 <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
