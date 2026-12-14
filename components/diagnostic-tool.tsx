'use client';
import { useMemo, useState } from 'react';
import Link from '@/components/safe-link';
import {
  ArrowRight,
  Check,
  Printer,
  RotateCcw,
  TriangleAlert,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress, ProgressLabel } from '@/components/ui/progress';
import {
  diagnosticGroups,
  diagnosticQuestions,
  diagnosticResult,
  encodeDiagnosticProfile,
} from '@/lib/diagnostic';
import { trackFunnelEvent } from '@/lib/funnel-events';
export function DiagnosticTool() {
  const [selected, setSelected] = useState<boolean[]>(
    diagnosticQuestions.map(() => false),
  );
  const checked = selected.filter(Boolean).length,
    score = Math.round((checked / diagnosticQuestions.length) * 100);
  const dimensions = diagnosticGroups.map((group) => {
    const indexes = diagnosticQuestions
        .map((question, index) => (question.group === group.key ? index : -1))
        .filter((index) => index >= 0),
      yes = indexes.filter((index) => selected[index]).length;
    return {
      ...group,
      score: Math.round((yes / indexes.length) * 100),
      missing: indexes
        .filter((index) => !selected[index])
        .map((index) => diagnosticQuestions[index].text),
    };
  });
  const result = useMemo(() => diagnosticResult(score), [score]),
    weakest = [...dimensions].sort((a, b) => a.score - b.score)[0],
    profile = encodeDiagnosticProfile(selected),
    applyUrl = `/apply?score=${score}&decision=${result.decision}&profile=${profile}&source=diagnostic`;
  return (
    <div className="space-y-14">
      <div className="grid gap-8 lg:grid-cols-[.78fr_1.22fr] lg:gap-12">
        <aside
          id="assessment-score"
          className="order-2 scroll-mt-5 self-start rounded-3xl border border-primary/20 bg-[#0e213a] p-6 text-white lg:order-1 lg:p-9 print:static lg:[@media(min-height:820px)]:sticky lg:[@media(min-height:820px)]:top-8"
        >
          <p className="font-bold text-primary">初步诊断报告</p>
          <div className="mt-5 flex items-end gap-2">
            <strong className="text-6xl font-bold text-primary lg:text-7xl">
              {score}
            </strong>
            <span className="pb-2 text-2xl text-white/75">/ 100</span>
          </div>
          <p className="mt-5 text-2xl font-bold" aria-live="polite">
            {result.decision} ·{' '}
            {score >= 80
              ? '可以沟通试点'
              : score >= 50
                ? '建议补齐条件'
                : '建议暂缓开发'}
          </p>
          <p className="mt-3 leading-7 text-white/80">{result.summary}</p>
          <div className="mt-8 space-y-5 border-t border-white/15 pt-7">
            {dimensions.map((dimension) => (
              <Progress
                key={dimension.key}
                value={dimension.score}
                className="gap-2 text-white"
              >
                <ProgressLabel>{dimension.label}</ProgressLabel>
                <span className="ml-auto text-base tabular-nums text-white/80">
                  {dimension.score}
                </span>
              </Progress>
            ))}
          </div>
          <div className="mt-8 border-t border-white/15 pt-6">
            <p className="font-semibold text-primary">
              {score === 100 ? '下一步' : '优先核实'}
            </p>
            <p className="mt-2 font-bold">
              {score === 100 ? '准备验证样本' : weakest.label}
            </p>
            <p className="mt-2 leading-7 text-white/80">
              {score === 100
                ? '请业务负责人用一笔真实任务复核以上条件，再决定试点范围。'
                : weakest.action}
            </p>
          </div>
        </aside>
        <div id="assessment-list" className="order-1 scroll-mt-5 lg:order-2">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 lg:hidden print:hidden">
            <output aria-live="polite">已勾选 {checked} / 12 项</output>
            <a
              href="#assessment-score"
              className="inline-flex min-h-11 items-center rounded-full border border-primary/40 px-4 text-primary"
            >
              查看得分 ↓
            </a>
          </div>
          <div className="space-y-10">
            {diagnosticGroups.map((group, groupIndex) => (
              <section key={group.key}>
                <div className="mb-4 flex items-end justify-between">
                  <div>
                    <span className="text-xs font-bold text-primary">
                      0{groupIndex + 1}
                    </span>
                    <h2 className="mt-1 text-2xl font-black">{group.label}</h2>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {dimensions[groupIndex].score}/100
                  </span>
                </div>
                <div className="space-y-3">
                  {group.questions.map((text, questionIndex) => {
                    const index = groupIndex * 3 + questionIndex;
                    return (
                      <button
                        key={text}
                        type="button"
                        aria-pressed={selected[index]}
                        onClick={() => {
                          if (!selected.some(Boolean))
                            trackFunnelEvent(
                              'diagnostic_started',
                              'diagnostic',
                              '/diagnostic',
                            );
                          setSelected((values) =>
                            values.map((value, current) =>
                              current === index ? !value : value,
                            ),
                          );
                        }}
                        className={`flex w-full cursor-pointer gap-4 rounded-2xl border p-4 text-left transition ${selected[index] ? 'border-primary bg-secondary' : 'border-foreground/15 bg-card hover:border-foreground/35'}`}
                      >
                        <span
                          className={`mt-0.5 grid size-6 shrink-0 place-items-center border ${selected[index] ? 'border-[#3657d6] bg-[#3657d6] text-white' : 'border-foreground/30'}`}
                        >
                          {selected[index] && <Check className="size-4" />}
                        </span>
                        <span className="leading-6">{text}</span>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
      <section className="border-y border-foreground/20 py-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="font-semibold text-primary">自测结果</p>
            <h2 className="mt-3 text-3xl font-black">试点前还要核实什么？</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-muted-foreground">
            {checked} / {diagnosticQuestions.length}{' '}
            项已勾选。自测结果仅供初步判断，正式实施前仍需核实流程、数据和负责人。
          </p>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {dimensions.map((dimension) => (
            <article
              key={dimension.key}
              className={`rounded-3xl border p-6 ${dimension.missing.length ? 'border-[#eaa684]/35 bg-[#211d24]' : 'border-primary/35 bg-secondary'}`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-black">{dimension.label}</h3>
                <b>{dimension.score}/100</b>
              </div>
              {dimension.missing.length ? (
                <>
                  <p className="mt-4 flex items-center gap-2 font-bold text-[#ffc49a]">
                    <TriangleAlert className="size-4" />
                    还需核验 {dimension.missing.length} 项
                  </p>
                  <ul className="mt-3 space-y-2 leading-7 text-[#d1dbe8]">
                    {dimension.missing.map((item) => (
                      <li key={item}>— {item}</li>
                    ))}
                  </ul>
                  <p className="mt-5 border-t border-foreground/10 pt-4 text-sm font-semibold leading-6">
                    建议：{dimension.action}
                  </p>
                </>
              ) : (
                <p className="mt-4 text-sm leading-6 text-primary">
                  三项初筛条件均已确认；现场诊断仍需核验原始证据。
                </p>
              )}
            </article>
          ))}
        </div>
        <div className="mt-5 rounded-3xl bg-[#0e213a] p-7 text-white">
          <p className="font-semibold text-primary">最小可行部署（MVD）建议</p>
          <p className="mt-4 max-w-4xl text-lg font-bold leading-8">
            {result.mvd}
          </p>
        </div>
        <div className="mt-7 flex flex-wrap gap-3 print:hidden">
          <Button
            onClick={() => {
              trackFunnelEvent(
                'diagnostic_apply_clicked',
                'diagnostic',
                '/diagnostic',
              );
              window.location.assign(applyUrl);
            }}
            size="lg"
            className="h-12 rounded-full px-5"
          >
            携带结果申请初步沟通 <ArrowRight />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="h-12 rounded-full"
            onClick={() => window.print()}
          >
            <Printer />
            打印 / 保存 PDF
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="h-12 rounded-full"
            onClick={() => {
              setSelected(diagnosticQuestions.map(() => false));
              document
                .querySelector<HTMLButtonElement>('#assessment-list button')
                ?.focus({ preventScroll: true });
              document.getElementById('assessment-list')?.scrollIntoView();
            }}
          >
            <RotateCcw />
            重新评估
          </Button>
        </div>
        <p className="mt-5 text-sm text-muted-foreground print:hidden">
          资格确认通过后，才会书面确认付费现场诊断的范围、周期和报价。{' '}
          <Link
            href="/field-diagnostic"
            className="font-bold text-primary underline underline-offset-4"
          >
            查看现场诊断交付物与边界
          </Link>
        </p>
        <p className="mt-5 text-xs text-muted-foreground">
          报告版本 1.0 · 诊断编号 {profile.toUpperCase()} · 编号只记录 12
          项是/否结果，不包含企业名称、联系人或业务描述。
        </p>
      </section>
    </div>
  );
}
