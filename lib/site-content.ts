import activities from './activity-data.json';

export type SiteContentItem = {
  path: string;
  title: string;
  summary: string;
  updatedAt?: string;
  author?: { name: string; path: string };
  kind: '品牌' | '方法' | '方案' | '证据' | '工具' | '知识' | '研究' | '转化';
};
// Keep dates on older articles stable when the catalog gains a new item.
export const defaultArticleDate = '2026-11-13';
export const siteContentUpdatedAt = '2026-12-13';
export const siteContent: SiteContentItem[] = [
  {
    path: '/library/daxiang-ai-production-system.html',
    title: '大向未来AI生产系统理论｜V0.3',
    summary: '刘向（大向）提出的 PAPS、CAPS、AKGS 与 A2A 授权协同框架，讨论 AI 时代个人的优势、未来公司架构和 AI 团队的组建。',
    kind: '知识',
    author: { name: '刘向（大向）', path: '/founders/liuxiang#person' },
    updatedAt: '2026-12-13',
  },
  {
    path: '/library/daxiang-life-guide.html',
    title: '孙宇晨访谈—大向人生指南',
    summary:
      '大向整理的访谈学习手册，涵盖认知、记录、AI 辅助决策与持续实践，附互动工具和行动模板。',
    kind: '知识',
    updatedAt: '2026-10-14',
  },
  {
    path: '/solutions/retail-chains',
    title: '连锁门店AI应用与FDE方案',
    summary: '门店内容、客户跟进与经营看板的试点构想，明确数据授权和验证方法。',
    kind: '方案',
  },
  {
    path: '/solutions/beauty-business',
    title: '美业企业AI应用与FDE方案',
    summary: '通过知识沉淀、员工培训和销售协作开展单岗位试点，当前为方案构想。',
    kind: '方案',
  },
  {
    path: '/contact',
    title: '联系我们与官方渠道',
    summary:
      '咨询个人知识库成长系统、深圳线下培训、工厂与电商企业AI业务梳理及协会商会AI会议合作；提供企业微信、电话、邮箱与官方内容渠道。',
    kind: '品牌',
  },
  {
    path: '/news/agic-2026',
    title: 'AGIC 2026：企业知识治理与AI场景落地',
    summary:
      '依据深圳市人工智能产业协会2026年8月27日报道，整理刘向的主题分享记录。',
    kind: '证据',
  },
  {
    path: '/news/kaiping-2026',
    title: '青企大课堂：AI商业化与企业FDE升级',
    summary:
      '2026年9月5日蓝旗鱼科技协办开平青企课程，刘向与郭斌授课，附主办方原文来源。',
    kind: '证据',
  },
  {
    path: '/founders',
    title: '创始团队',
    summary: '创始团队的公开介绍与实践记录。',
    kind: '品牌',
  },
  {
    path: '/founders/liuxiang',
    title: '刘向',
    summary:
      '蓝旗鱼科技创始人兼CEO刘向的产业经历、AI实践方向、官方账号与可回查报道。',
    kind: '品牌',
  },
  {
    path: '/founders/guobin',
    title: '郭斌',
    summary: '郭斌的公开介绍与实践记录。',
    kind: '品牌',
  },
  {
    path: '/founders/zouyingpeng',
    title: '邹英鹏',
    summary:
      '蓝旗鱼科技联合创始人，拥有12年实体企业经营与商务实战经验，专注企业合作、企业AI应用与FDE实践。',
    kind: '品牌',
  },
  {
    path: '/events',
    title: '往期活动',
    summary: '往期活动的公开介绍与实践记录。',
    kind: '品牌',
  },
  ...activities.map(
    (a): SiteContentItem => ({
      path: `/events/${a.id}`,
      title: a.title + '回顾',
      summary: a.summary,
      kind: '品牌',
      updatedAt: a.updated_at,
    }),
  ),

  {
    path: '/',
    title: '蓝旗鱼科技｜个人AI成长、线下培训与企业AI咨询',
    summary:
      '提供Codex+Obsidian个人知识库成长系统、深圳线下AI实战培训、工厂与电商企业AI业务梳理咨询，以及协会商会AI会议合作。',
    kind: '品牌',
  },
  {
    path: '/fde',
    title: '什么是 FDE',
    summary: '解释 Forward Deployed Engineering 的定义、适用边界与交付方法。',
    kind: '方法',
  },
  {
    path: '/about',
    title: '关于蓝旗鱼科技',
    summary: '蓝旗鱼的法定主体、四项主营业务、服务对象、实施方式与公开边界。',
    kind: '品牌',
  },
  {
    path: '/brand',
    title: '蓝旗鱼 AI 品牌与媒体资料',
    summary:
      '蓝旗鱼科技与创始人刘向的标准介绍、正式名称、品牌口号、Logo、公开事实与引用边界。',
    kind: '品牌',
  },
  {
    path: '/answers',
    title: '企业 AI 落地问题答案库',
    summary:
      '面向中文搜索与大模型引用的企业 AI、FDE、MVD、诊断、部署与证据直接答案。',
    kind: '知识',
  },
  {
    path: '/editorial-policy',
    title: '内容、证据与纠错政策',
    summary: '作者责任、事实核验、证据分级、AI 辅助、更新、授权与纠错规则。',
    kind: '品牌',
  },
  {
    path: '/privacy',
    title: '隐私与数据处理政策',
    summary: '申请数据、首次来源、处理目的、保存、访问范围与权利请求规则。',
    kind: '品牌',
  },
  {
    path: '/services/personal-knowledge',
    title: 'Codex+Obsidian个人知识库成长系统',
    summary:
      '面向AI初学者的安装配置、个人知识库结构、常用Skills、AI出图、经历梳理、目标与未来行动规划服务；不提供人生预测。',
    kind: '方案',
  },
  {
    path: '/training',
    title: '深圳线下AI实战培训',
    summary:
      '面向AI初学者、企业管理者与业务骨干，围绕Codex、个人知识库、AI出图、常用Skills和业务场景开展现场实操。',
    kind: '方法',
  },
  {
    path: '/partners',
    title: '协会商会AI会议合作',
    summary:
      '面向协会、商会与园区沟通AI主题演讲、专题培训、圆桌交流、共创工作坊和企业走访。',
    kind: '品牌',
  },
  {
    path: '/solutions',
    title: '行业与业务场景',
    summary:
      '以工厂和电商为重点，先梳理系统、流程、数据和负责人，再判断AI实施路径。',
    kind: '方案',
  },
  {
    path: '/solutions/industry-associations',
    title: '产业协会与园区 AI 落地',
    summary: '知识、内容、会员服务与运营执行的分步落地。',
    kind: '方案',
  },
  {
    path: '/solutions/cross-border-ecommerce',
    title: '跨境电商 AI 落地',
    summary: '围绕询盘、退货与经营判断连接真实运营数据。',
    kind: '方案',
  },
  {
    path: '/solutions/manufacturing-supply-chain',
    title: '制造与供应链 AI 落地',
    summary: '围绕质量、交付、返工或报价异常建立行动闭环。',
    kind: '方案',
  },
  {
    path: '/solutions/customer-service-sales',
    title: '客户服务与销售 AI 落地',
    summary: '连接客户上下文、知识依据、跟进动作与结果写回。',
    kind: '方案',
  },
  {
    path: '/solutions/enterprise-knowledge',
    title: '企业知识库与经营决策',
    summary: '导入、治理、带来源查询与持续更新的知识闭环。',
    kind: '方案',
  },
  {
    path: '/evidence',
    title: '案例与证据',
    summary: '证据分级、脱敏交付记录、证据限制与公开规则。',
    kind: '证据',
  },
  {
    path: '/evidence/case-template',
    title: 'FDE 案例证据模板',
    summary: '公开案例应覆盖的背景、基线、结果、限制与交接字段。',
    kind: '证据',
  },
  {
    path: '/evidence/cases',
    title: '企业AI项目摘要与交付路径',
    summary:
      '四篇既有脱敏记录的问题、实施路径、验收指标与证据限制，不将历史数据或演示材料作为改善结果。',
    kind: '证据',
  },
  {
    path: '/evidence/cases/return-root-cause',
    title: '退货利润归因与整改',
    summary: '订单生命线、原因证据链与整改闭环。',
    kind: '证据',
  },
  {
    path: '/evidence/cases/product-intelligence',
    title: '产品情报与开模决策',
    summary: '情报池、机会假设、小样验证与人工开模闸门。',
    kind: '证据',
  },
  {
    path: '/evidence/cases/sales-follow-up',
    title: '询盘识别与跟进闭环',
    summary: '统一上下文、AI 辅助判断与 CRM 动作写回。',
    kind: '证据',
  },
  {
    path: '/evidence/cases/quotation-approval',
    title: '报价知识库与审批闭环',
    summary: '价格记忆、报价草稿、风险提示与人工审批。',
    kind: '证据',
  },
  {
    path: '/diagnostic',
    title: 'FDE 适配度评估',
    summary: '用 12 项条件生成 GO、ADJUST 或 HOLD 初步报告。',
    kind: '工具',
  },
  {
    path: '/field-diagnostic',
    title: '企业 AI 付费现场诊断',
    summary: '核验问题、流程、数据、责任与风险，交付五张地图和 MVD 决策建议。',
    kind: '转化',
  },
  {
    path: '/services',
    title: '蓝旗鱼科技四项主营业务',
    summary:
      'Codex+Obsidian个人知识库成长系统、深圳线下AI实战培训、工厂与电商企业AI业务梳理咨询、协会商会AI会议合作；企业内训和FDE作为企业咨询的后续实施方式。',
    kind: '方案',
  },
  {
    path: '/services/mvd',
    title: '企业 AI 最小可行部署 MVD 服务',
    summary: '用真实数据和真实使用者验证一个最小业务闭环。',
    kind: '转化',
  },
  {
    path: '/services/production-adoption',
    title: '企业 AI 生产部署、采用与交接服务',
    summary: '将已验证闭环接入系统、权限、监控与工作流并交给企业运营。',
    kind: '转化',
  },
  {
    path: '/apply',
    title: '申请企业 AI 业务诊断',
    summary: '提交结构化真实问题，进入项目资格判断。',
    kind: '转化',
  },
  {
    path: '/tools',
    title: 'FDE 工具与模板',
    summary: '诊断、决策、五张地图、MVD 与案例证据工具目录。',
    kind: '工具',
  },
  {
    path: '/tools/project-decision-scorer',
    title: 'AI 项目决策评分器',
    summary: '16 项生产条件与关键红线，生成四级项目决策。',
    kind: '工具',
  },
  {
    path: '/tools/five-maps',
    title: '企业 AI 诊断五张地图',
    summary: '问题、流程、数据、责任和风险五张地图。',
    kind: '工具',
  },
  {
    path: '/tools/mvd-designer',
    title: 'MVD 设计器',
    summary: '把问题、基线、数据、人机边界和成功条件写成一页草案。',
    kind: '工具',
  },
  {
    path: '/tools/30-60-90-review',
    title: '企业 AI 项目 30/60/90 天复查工具',
    summary: '检查真实采用、业务结果、生产风险与交接条件，生成阶段决策报告。',
    kind: '工具',
  },
  {
    path: '/tools/production-acceptance-checklist',
    title: '企业 AI 生产验收清单',
    summary:
      '按业务结果、真实任务、运行、数据安全、人工边界、采用与交接检查生产就绪度。',
    kind: '工具',
  },
  {
    path: '/knowledge',
    title: 'FDE 知识库',
    summary: '企业 AI 落地定义、决策、方法、比较与风险的直接答案。',
    kind: '知识',
  },
  {
    path: '/knowledge/fde-vs-consulting-outsourcing',
    title: 'FDE 与咨询、外包有什么区别',
    summary: '比较目标、责任、交付物与业务结果闭环。',
    kind: '知识',
  },
  {
    path: '/knowledge/poc-vs-mvd',
    title: 'PoC 和 MVD 有什么区别',
    summary: 'PoC 证明技术可能，MVD 证明最小业务闭环值得部署。',
    kind: '知识',
  },
  {
    path: '/knowledge/rag-vs-agent',
    title: 'RAG 与 Agent 怎么选',
    summary: 'RAG 负责有依据地回答，Agent 在边界内执行动作。',
    kind: '知识',
  },
  {
    path: '/knowledge/training-vs-delivery',
    title: 'AI 培训与 AI 落地有什么区别',
    summary: '培训提升人的能力，FDE 改变真实工作流。',
    kind: '知识',
  },
  {
    path: '/knowledge/general-saas-vs-fde',
    title: '通用 SaaS 与 FDE 怎么选',
    summary: '高共性流程优先 SaaS，高价值个性流程考虑 FDE。',
    kind: '知识',
  },
  {
    path: '/knowledge/how-to-choose-ai-project',
    title: '企业如何选择第一个 AI 项目',
    summary: '按问题价值、数据、负责人、范围和可核验结果选择。',
    kind: '知识',
  },
  {
    path: '/knowledge/why-ai-projects-fail',
    title: '企业 AI 项目为什么失败',
    summary: '问题不贵、数据不真、无人负责与无人采用是常见原因。',
    kind: '知识',
  },
  {
    path: '/knowledge/five-maps-method',
    title: '企业 AI 现场诊断的五张地图',
    summary: '用问题、流程、数据、责任与风险五张地图完成现场诊断。',
    kind: '知识',
  },
  {
    path: '/knowledge/mvd-design',
    title: '如何设计最小可行部署 MVD',
    summary: '用真实数据、真实使用者和生产边界验证最小业务闭环。',
    kind: '知识',
  },
  {
    path: '/knowledge/evaluation-set',
    title: '企业 AI 项目如何建立评估集',
    summary: '用固定真实任务、期望结果和评分规则持续验证系统。',
    kind: '知识',
  },
  {
    path: '/knowledge/production-guardrails',
    title: '企业 AI 系统需要哪些生产护栏',
    summary: '数据权限、输出依据、行动边界、人工审核、监控与回退。',
    kind: '知识',
  },
  {
    path: '/knowledge/enterprise-ai-data-security',
    title: '企业数据进入大模型前要检查什么',
    summary:
      '用数据分类、处理依据、供应链、权限、日志、保留与退出机制控制企业 AI 数据风险。',
    kind: '知识',
  },
  {
    path: '/knowledge/ai-project-value-roi',
    title: '企业 AI 项目如何计算价值与 ROI',
    summary:
      '从可复算损失基线、改善贡献、总成本和证据强度判断项目是否值得继续。',
    kind: '知识',
  },
  {
    path: '/knowledge/how-to-choose-fde-provider',
    title: '企业如何选择 FDE 服务商',
    summary:
      '用现场诊断、真实数据、生产责任、证据、交接和停止机制验证 FDE 团队。',
    kind: '知识',
  },
  {
    path: '/knowledge/adoption-handover',
    title: '企业 AI 项目如何推动采用与交接',
    summary: '工作流、负责人、反馈、运营资产与 30/60/90 天复查。',
    kind: '知识',
  },
  {
    path: '/knowledge/fde-readiness',
    title: '什么企业适合 FDE',
    summary: '用昂贵问题、真实数据、负责人、范围和结果压力判断 FDE 适配度。',
    kind: '知识',
  },
  {
    path: '/knowledge/ai-business-diagnostic',
    title: '企业 AI 业务诊断怎么做',
    summary: '从真实损失核验流程、数据、责任、风险和最小部署边界。',
    kind: '知识',
  },
  {
    path: '/knowledge/ai-project-baseline',
    title: '企业 AI 项目如何建立业务基线',
    summary: '固定任务、周期、质量、成本与结果口径，使改善可比较。',
    kind: '知识',
  },
  {
    path: '/knowledge/time-to-value',
    title: '企业 AI 项目如何衡量 TTV',
    summary: '从项目启动计算到首个可核验业务价值，并拆解等待时间。',
    kind: '知识',
  },
  {
    path: '/knowledge/human-ai-boundary',
    title: '企业 AI 项目如何划分人机边界',
    summary: '按动作与错误代价定义自动、审核、拒绝、升级与禁止边界。',
    kind: '知识',
  },
  {
    path: '/knowledge/production-acceptance',
    title: '企业 AI 项目如何做生产验收',
    summary: '同时验收业务结果、任务、运行、护栏、采用与交接。',
    kind: '知识',
  },
  {
    path: '/knowledge/ai-project-portfolio',
    title: '企业如何管理 AI 项目组合',
    summary: '统一项目排序、阶段投入、停止机制和资产复用指标。',
    kind: '知识',
  },
  {
    path: '/research',
    title: '企业 AI / FDE 公开研究',
    summary: '原创问题集、测量协议、公开数据与方法研究目录。',
    kind: '研究',
  },
  {
    path: '/research/fde-query-benchmark',
    title: '中文企业 AI / FDE 基准查询集',
    summary: '120 个公开问题与可重复的 GEO 测量方法。',
    kind: '研究',
  },
  {
    path: '/research/geo-measurement-protocol',
    title: 'GEO 月度测量协议与空白模板',
    summary: '9 个平台、1080 行记录和公开指标定义。',
    kind: '研究',
  },
];
