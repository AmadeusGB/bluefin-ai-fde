import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import {
  ServiceContact,
  ServiceIntro,
  ServiceSteps,
} from '@/components/service-detail';
import { WorldShell } from '@/components/world/shell';
import { shareCard } from '@/lib/share-card';

export const metadata: Metadata = {
  title: 'Codex + Obsidian 个人知识库成长系统',
  description:
    '蓝旗鱼科技为 AI 初学者提供 Codex 与 Obsidian 安装配置、个人知识库搭建和上手辅导。用自己的资料练习检索、AI 出图、Skills 调用、过往经历复盘与行动规划。',
  alternates: { canonical: '/services/personal-knowledge' },
  openGraph: shareCard(
    '/services/personal-knowledge',
    '/world/personal-knowledge-city-v1.webp',
    'Codex 与 Obsidian 知识之城',
  ),
};

const stages = [
  [
    '安装工具，找到文件',
    '在你的电脑上配置 Codex 和 Obsidian，确认笔记存在哪里，练习备份和恢复。',
  ],
  [
    '整理第一批资料',
    '从一份笔记、一次会议或一个项目开始，区分原始资料、个人判断和待办事项，用链接把相关内容串起来。',
  ],
  [
    '把常用做法存成 Skills',
    '把反复要做的步骤写成可复用的操作说明。练习调用已有的 Skill，整理资料、起草文章，或用 AI 出图并修改。',
  ],
  [
    '用一件新任务验收',
    '换一份资料，自己完成一次整理、检索和核对。回看做过的项目，选出下一步值得投入的方向。',
  ],
] as const;

export default function Page() {
  return (
    <WorldShell>
      <div className="service-detail">
        <ServiceIntro
          model="pages"
          label="个人知识库成长系统"
          title={
            <>
              让旧笔记，
              <br />
              帮上今天的忙
            </>
          }
          description="蓝旗鱼科技帮你装好 Codex + Obsidian。用 Obsidian 保存笔记和原始资料，用 Codex 找线索、做复盘、列行动计划。零基础也可以从一份自己的笔记开始。"
          image="/world/personal-knowledge-city-v1.webp"
          alt="Codex 和 Obsidian 图标下的知识之城，用不同街区示意个人笔记的主题分类"
          action={{ title: '咨询知识库搭建', href: '#consult' }}
          secondary={{ title: '看搭建步骤', href: '#setup' }}
        />
        <section className="offer-section">
          <p className="offer-kicker">练习示例</p>
          <h2 className="offer-subtitle">存下来的资料，下一次怎么用？</h2>
          <div className="offer-pair">
            <article>
              <h3>把项目笔记变成经验清单</h3>
              <p>
                把旧项目的会议笔记和复盘放在一起，让 Codex
                找出反复出现的问题。点回原文核对后，把经验整理成下次开工前的检查清单。
              </p>
              <blockquote>
                “找出上次延期前出现过的信号。每条都列出原笔记和日期，没写明的地方请留空。”
              </blockquote>
            </article>
            <article>
              <h3>从过往经历里找下一步</h3>
              <p>
                把工作经历、学习记录和关键选择排成时间线，观察自己反复投入的方向，选一件下个月能亲自验证的事。
              </p>
              <blockquote>
                “根据我这一年的记录，列出我主动做过三次以上的事。哪些值得再试一次？把事实和建议分开。”
              </blockquote>
            </article>
          </div>
        </section>
        <ServiceSteps
          label="搭建与辅导"
          title="从第一次安装，到自己会用"
          steps={stages}
          id="setup"
        >
          <Link className="offer-link" href="/training">
            也可以到深圳现场学习
            <ArrowUpRight aria-hidden size={18} />
          </Link>
        </ServiceSteps>
        <section className="offer-section offer-split">
          <div>
            <p className="offer-kicker">资料与隐私</p>
            <h2 className="offer-subtitle">先选能用的资料</h2>
          </div>
          <div className="offer-note">
            <p>
              本地笔记、云端同步和外部模型有不同的访问范围。安装前先说明哪些文件可以读取、哪些可以同步，哪些内容可以交给模型处理。
            </p>
            <p>
              第一次练习可以用公开文章或脱敏笔记。请勿发送账号密码、客户名单或未经授权的公司文件。
            </p>
            <Link className="offer-link" href="/privacy">
              阅读隐私说明
              <ArrowUpRight aria-hidden size={18} />
            </Link>
          </div>
        </section>
        <ServiceContact title="说说你想整理的第一批资料">
          告诉我们电脑系统、平时用什么记笔记，以及最想用 AI
          完成的一件事。我们会据此确认安装范围、辅导内容和费用。
        </ServiceContact>
      </div>
    </WorldShell>
  );
}
