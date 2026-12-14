// One chart for the projected markers, voyage log and the canonical site routes.
export const chart = [
  {
    name: '个人知识库',
    place: '记忆书塔',
    color: '#adbcff',
    url: '/services/personal-knowledge',
    title: '把过往的经历，变成能用的知识。',
    action: '查看搭建流程',
    stops: [
      [
        '搭建',
        '从一份笔记开始，装好 Codex 和 Obsidian，把项目、日记和参考资料分开放。',
      ],
      ['复盘', '找出上次会议的决定，生成这周的行动清单，再回到原始记录核对。'],
      [
        '复用',
        '把常用的整理步骤存成 Skill。下一份笔记进来时，直接沿用相同的做法。',
      ],
    ],
  },
  {
    name: '深圳 AI 培训',
    place: '日光剧场',
    color: '#ffca73',
    url: '/training',
    action: '查看课程与报名',
    title: '带一件工作来，现场练一遍。',
    stops: [
      [
        'AI 入门',
        '带上能安装软件的电脑，从一个真实任务开始，学习怎样给 AI 说明目标、资料和要求。',
      ],
      [
        '快速出图',
        '从活动介绍提取主题、时间和地点，做出海报初稿，逐项检查细节。',
      ],
      [
        '业务实战',
        '用脱敏的售后记录练习退货分类，再抽查原文，看看哪些判断需要人来做。',
      ],
    ],
  },
  {
    name: '企业 AI 咨询',
    place: '智造港',
    color: '#68ffe0',
    url: '/services#enterprise-consulting',
    action: '了解企业咨询',
    title: '订单晚了，卡在哪一步？',
    stops: [
      [
        '工厂跟单',
        '把承诺交期、到料记录和生产进度放在一起。AI 标出时间冲突，跟单员再找车间确认。',
      ],
      [
        '电商售后',
        '将同款商品的退货原因归类，核对售后原文，再决定先改详情页还是检查库存。',
      ],
      [
        '评估试点',
        '选一个重复任务，记录原来要花多久。用同一批订单比较处理时间和漏报次数。',
      ],
    ],
  },
  {
    name: '协会商会合作',
    place: '星环会馆',
    color: '#ffacd5',
    url: '/partners',
    action: '查看合作方式',
    title: '从会员的问题，定一场 AI 活动。',
    stops: [
      [
        '选题',
        '先向会员征集一两个日常工作里最费时的问题，结合行业和听众基础确定主题。',
      ],
      [
        '形式',
        '主题演讲适合交流思路，专题课适合拆解案例，工作坊可以让会员带着材料动手试。',
      ],
      [
        '筹备',
        '告诉我们活动城市、计划日期、人数和时长，一起安排演示、练习与现场答疑。',
      ],
    ],
  },
] as const;
export function berth(path: string) {
  if (path === '/') return -1;
  if (/^\/(training|events)(\/|$)/.test(path)) return 1;
  if (
    /^\/(services\/personal-knowledge|knowledge|research|answers|library)(\/|$)/.test(
      path,
    )
  )
    return 0;
  if (
    /^\/(partners|news|about|contact|brand|founders|privacy|editorial-policy|solutions\/industry-associations)(\/|$)/.test(
      path,
    )
  )
    return 3;
  return 2;
}
export const isPublicRoute = (path: string) =>
  path === '/' ||
  /^\/(training|events|services|knowledge|research|answers|partners|news|about|contact|brand|founders|privacy|editorial-policy|solutions|apply|diagnostic|field-diagnostic|evidence|fde|tools)(\/|$)/.test(
    path,
  );
