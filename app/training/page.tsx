import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import {
  ServiceContact,
  ServiceIntro,
  ServiceSteps,
} from '@/components/service-detail';
import { WorldShell } from '@/components/world/shell';
import { organizationId, siteUrl } from '@/lib/knowledge-graph';
import { shareCard } from '@/lib/share-card';

export const metadata: Metadata = {
  title: '深圳线下 AI 实战培训｜Codex 基础班与高阶班',
  description:
    '蓝旗鱼科技在深圳开展线下 AI 实战培训，面向初学者、企业管理者和业务骨干，现场练习 Codex、AI 出图、Skills、个人知识库和业务流程。查看课程大纲、往期现场和报名方式。',
  alternates: { canonical: '/training' },
  openGraph: shareCard(
    '/training',
    '/events/2026/foundation-0912.webp',
    '深圳线下 AI 实战培训课堂',
  ),
};

const courses = [
  {
    title: 'Codex AI 应用基础班',
    audience: '第一次上手 AI',
    summary:
      '适合零基础学习者。从安装、提问和修改开始，练习写文案、出图、整理笔记，体验多个智能体如何分工。',
    exercise: '拿一份活动介绍，做出海报初稿，逐项核对时间、地点和文字。',
    poster: '/training/codex-foundation-poster.jpg',
    recap: '/events/foundation-0912',
    photo: '/world/foundation-0912-2.webp',
    alt: '蓝旗鱼初阶课程现场，学员用笔记本电脑实操',
  },
  {
    title: 'Codex AI 高阶实战班',
    audience: '已会使用 AI，准备解决工作问题',
    summary:
      '适合管理者、技术与业务骨干。选一件真实任务，拆出数据来源、操作步骤、人工复核和验收方法。',
    exercise:
      '用脱敏售后记录练习退货归类，抽查判断依据，找出需要人工处理的情况。',
    poster: '/training/codex-advanced-poster.jpg',
    recap: '/events/advanced-0913',
    photo: '/events/2026/advanced-0913.webp',
    alt: '蓝旗鱼高阶课现场，讲师讲解 Second Myself 智能体主题',
  },
];

const modules = [
  [
    'AI 与 Codex 入门',
    '把一句模糊需求说清楚，写出要用的资料、希望得到的结果和检查方法。',
  ],
  [
    'AI 出图与内容创作',
    '确定读者、用途和画面重点，做出第一稿，再针对具体问题修改。',
  ],
  [
    '调用常用 Skills',
    '安装并使用一个可复用的 Skill，换一份资料，检查同一套操作还能不能用。',
  ],
  [
    '搭建个人知识库',
    '用 Obsidian 归档原始资料和自己的笔记，再练习从结果追溯到原文。',
  ],
  [
    '拆解工作任务',
    '选一个重复环节，找出 AI 可以完成的步骤和必须由人确认的判断。',
  ],
  [
    '作品展示与复盘',
    '展示作品或工作样例，记录修改过程和检查清单，方便回到岗位后再做一次。',
  ],
] as const;

export default function Page() {
  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    '@id': `${siteUrl}/training#course`,
    url: `${siteUrl}/training`,
    name: '蓝旗鱼深圳线下 AI 实战培训',
    description: metadata.description,
    image: `${siteUrl}/events/2026/foundation-0912.webp`,
    provider: { '@id': organizationId },
    inLanguage: 'zh-CN',
    teaches: modules.map(([title]) => title),
    about: { '@id': `${siteUrl}/training#service` },
  };
  return (
    <WorldShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />
      <div className="service-detail">
        <ServiceIntro
          model="orbit"
          label="深圳线下 AI 实战培训"
          title={
            <>
              带一件工作来，
              <br />
              跟着做一遍
            </>
          }
          description="蓝旗鱼科技的深圳线下课从动手开始。初学者可以试着做一张海报、整理一组笔记。已经在用 AI 的人，可以带一段工作流程来，练习如何检查和改进结果。"
          image="/events/2026/foundation-0912.webp"
          alt="蓝旗鱼 2026 年 9 月初阶课程现场，学员使用电脑跟随投影练习"
          source={{
            href: '/events/foundation-0912',
            title: '初阶课堂 · 2026.09.12',
          }}
          action={{ title: '咨询近期班次', href: '#consult' }}
          secondary={{ title: '基础班还是高阶班？', href: '#courses' }}
        />
        <section className="offer-section" id="courses">
          <p className="offer-kicker">选课指南</p>
          <h2 className="offer-subtitle">按你现在会做的事选班</h2>
          <div className="offer-pair">
            {courses.map((course) => (
              <article key={course.title}>
                <div className="offer-photo-strip">
                  <Image
                    src={course.photo}
                    alt={course.alt}
                    fill
                    sizes="(max-width: 740px) 100vw, (max-width: 1330px) 46vw, 575px"
                  />
                </div>
                <p className="offer-kicker">{course.audience}</p>
                <h3>{course.title}</h3>
                <p>{course.summary}</p>
                <p className="offer-metric">
                  <strong>练习示例</strong>
                  {course.exercise}
                </p>
                <div className="offer-actions">
                  <a
                    className="offer-link"
                    href={course.poster}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    打开课程海报
                    <ArrowUpRight aria-hidden size={18} />
                  </a>
                  <Link className="offer-link" href={course.recap}>
                    往期课堂
                    <ArrowUpRight aria-hidden size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
        <ServiceSteps
          label="课程模块"
          title="从提出需求到检查结果"
          steps={modules}
        >
          <p className="offer-summary">
            各班会根据学员基础和课时选用不同模块。课堂样例用于学习，接入公司系统前还要确认数据权限和验收条件。
          </p>
          <Link className="offer-link" href="/services/personal-knowledge">
            单独搭建个人知识库
            <ArrowUpRight aria-hidden size={18} />
          </Link>
        </ServiceSteps>
        <section className="offer-section offer-split">
          <div>
            <p className="offer-kicker">企业包班与协会专题课</p>
            <h2 className="offer-subtitle">团队一起学什么？</h2>
            <Link className="offer-link" href="/partners">
              了解商协会会议合作
              <ArrowUpRight aria-hidden size={18} />
            </Link>
          </div>
          <div className="offer-note">
            <p>
              销售团队可以练习从询盘中找出待确认的信息，运营团队可以带一份脱敏周报来复盘。请先说明岗位、人数和能用的资料，我们再一起选练习。
            </p>
            <p>江门专题课的两张往期海报可供选题参考，近期班次请另行咨询。</p>
            <div className="offer-actions">
              <a
                className="offer-link"
                href="/events/jiangmen-fde-poster.jpg"
                target="_blank"
                rel="noopener noreferrer"
              >
                企业 AI 商业化与 FDE 升级
                <ArrowUpRight aria-hidden size={18} />
              </a>
              <a
                className="offer-link"
                href="/events/jiangmen-codex-poster.jpg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Codex 应用基础
                <ArrowUpRight aria-hidden size={18} />
              </a>
              <Link className="offer-link" href="/events">
                全部往期活动
                <ArrowUpRight aria-hidden size={18} />
              </Link>
            </div>
          </div>
        </section>
        <ServiceContact title="想参加深圳下一期线下课？">
          告诉我们你的 AI
          使用经验、想练的任务和方便上课的时间。具体日期、上课地点、课程安排和费用以当期报名信息为准。
        </ServiceContact>
      </div>
    </WorldShell>
  );
}
