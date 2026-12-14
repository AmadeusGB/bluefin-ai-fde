import type { Metadata } from 'next';
import Link from '@/components/safe-link';
import { ArrowRight } from 'lucide-react';
import { DiagnosticTool } from '@/components/diagnostic-tool';
import { Button } from '@/components/ui/button';
import { PageHero, SiteFooter, SiteHeader } from '@/components/site-shell';
export const metadata: Metadata = {
  title: '企业 AI 项目自测与 FDE 适配度评估',
  description:
    '用 12 项条件初步判断企业是否适合启动 FDE，并获得 GO、ADJUST 或 HOLD 建议。',
  alternates: { canonical: '/diagnostic' },
};
export default function DiagnosticPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: '蓝旗鱼 FDE 适配度评估',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description:
      '通过问题价值、数据条件、组织条件和部署采用四个维度，生成企业 FDE 项目初步诊断报告。',
  };
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="企业 AI 项目自测 · 12 项条件"
          title="你的项目适合开始试点吗？"
          intro="选一个具体的业务问题，勾选已经满足的条件。拿不准的先留空。页面会按勾选比例计算得分，列出还需核实的事项。无需填写联系方式即可查看或打印结果。"
        />
        <section className="px-5 py-10 lg:px-10">
          <div className="mx-auto max-w-[1240px]">
            <DiagnosticTool />
          </div>
        </section>
        <section className="bg-secondary px-5 py-18 lg:px-10">
          <div className="mx-auto grid max-w-[1300px] gap-8 md:grid-cols-3">
            <div>
              <b className="text-xl">80 分及以上 · GO</b>
              <p className="mt-2 text-muted-foreground">
                进入 30 分钟资格确认，核验问题、数据和负责人。
              </p>
            </div>
            <div>
              <b className="text-xl">50–79 分 · ADJUST</b>
              <p className="mt-2 text-muted-foreground">
                先补齐最低维度，再判断是否进入付费现场诊断。
              </p>
            </div>
            <div>
              <b className="text-xl">低于 50 分 · HOLD</b>
              <p className="mt-2 text-muted-foreground">
                暂停开发，先把问题价值与组织条件说清楚。
              </p>
            </div>
          </div>
        </section>
        <section className="bg-[#0b1238] px-5 py-16 text-white lg:px-10">
          <div className="mx-auto flex max-w-[1300px] flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <p className="eyebrow text-[#cdd5ff]">需要更严格的项目判断？</p>
              <h2 className="mt-4 text-3xl font-black">
                评估试点风险，约定何时停止。
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                nativeButton={false}
                render={<Link href="/tools/project-decision-scorer" />}
                className="h-12 rounded-full bg-secondary text-foreground hover:bg-secondary"
              >
                进入项目决策评分器 <ArrowRight />
              </Button>
              <Button
                nativeButton={false}
                render={<Link href="/field-diagnostic" />}
                variant="outline"
                className="h-12 rounded-full border-white/30 bg-transparent text-white hover:bg-card hover:text-foreground"
              >
                查看付费现场诊断
              </Button>
            </div>
          </div>
        </section>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
