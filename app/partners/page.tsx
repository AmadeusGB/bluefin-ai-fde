import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import {
  ServiceContact,
  ServiceIntro,
  ServiceSteps,
} from '@/components/service-detail';
import { ReportList } from '@/components/world/report-list';
import { WorldShell } from '@/components/world/shell';
import { shareCard } from '@/lib/share-card';

export const metadata: Metadata = {
  title: '协会商会 AI 会议合作｜演讲、培训与工作坊',
  description:
    '蓝旗鱼科技面向协会、商会、园区与企业家组织提供 AI 主题演讲、专题培训、圆桌交流与工作坊合作。查看深圳 AGIC 分享、开平青企大课堂报道和活动筹备建议。',
  alternates: { canonical: '/partners' },
  openGraph: shareCard(
    '/partners',
    '/events/2026/kaiping-0905.webp',
    '开平青企大课堂专题课',
  ),
};

const formats = [
  [
    '主题演讲',
    '适合行业大会或会员年会。用企业熟悉的订单、报价和售后问题，讲清楚 AI 能帮哪一步、哪里仍要人判断。',
  ],
  [
    '专题培训',
    '适合希望会员亲手练习的专场。可按半天、一天或系列课安排 Codex、知识库或企业业务练习。',
  ],
  [
    '圆桌对谈',
    '适合企业负责人交流。提前征集会员提问，让不同岗位聊一聊做法、成本和踩过的坑。',
  ],
  [
    '共创工作坊',
    '适合有具体问题的团队。可结合企业走访，现场画出一条流程，选出一个可以试验的环节并约定复盘方式。',
  ],
] as const;

export default function Page() {
  return (
    <WorldShell>
      <div className="service-detail">
        <ServiceIntro
          model="network"
          label="协会商会 AI 会议合作"
          title={
            <>
              从会员的问题，
              <br />
              定一场 AI 活动
            </>
          }
          description="蓝旗鱼科技与协会、商会、园区和企业家组织共同策划活动。会员想看 AI 能做什么，还是想带着业务问题动手练？根据参会者和会议目标，我们一起选题、定形式。"
          image="/events/2026/agic-0827.webp"
          alt="蓝旗鱼科技创始人刘向在 2026 深圳 AGIC 大会现场分享企业知识治理与 AI 场景落地"
          source={{ href: '/news/agic-2026', title: '深圳 AGIC · 2026.08.27' }}
          action={{ title: '洽谈会议合作', href: '#consult' }}
          secondary={{ title: '看活动报道', href: '#reports' }}
        />
        <ServiceSteps
          label="合作形式"
          title="听一场，还是动手做一场？"
          steps={formats}
        >
          <Link className="offer-link" href="/training">
            了解线下实操课程
            <ArrowUpRight aria-hidden size={18} />
          </Link>
        </ServiceSteps>
        <section className="offer-section">
          <p className="offer-kicker">选题示例</p>
          <h2 className="offer-subtitle">同样聊 AI，换一群人就换一种讲法</h2>
          <div className="offer-pair">
            <article>
              <p className="offer-kicker">制造业商会 · 主题分享与圆桌</p>
              <h3>报价为什么总要问老师傅？</h3>
              <p>
                拿一张脱敏询价单，请业务员说说缺哪些条件，工程师说明工艺差异，再讨论
                AI 可以查哪些历史记录、最后由谁拍板。
              </p>
            </article>
            <article>
              <p className="offer-kicker">电商协会 · 现场工作坊</p>
              <h3>怎样从退货留言里找线索？</h3>
              <p>
                让运营和客服读同一组留言，先各自分类，再比较 AI
                给出的结果。一条条回看原文，找出分歧，整理成团队可复用的分类说明。
              </p>
            </article>
          </div>
        </section>
        <section className="offer-section" id="reports">
          <p className="offer-kicker">公开报道</p>
          <h2 className="offer-subtitle">深圳大会与开平课堂</h2>
          <ReportList slugs={['agic-2026', 'kaiping-2026']} />
          <Link className="offer-link" href="/events/kaiping-0905">
            看开平专题课现场
            <ArrowUpRight aria-hidden size={18} />
          </Link>
        </section>
        <ServiceContact title="一起定议题和档期">
          请说明主办方、会员行业、预计人数、城市与时间。再带一个会员最关心的问题，我们就能一起讨论讲什么、怎么参与，以及会后要留下哪些资料。
        </ServiceContact>
      </div>
    </WorldShell>
  );
}
