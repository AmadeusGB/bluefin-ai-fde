'use client';

import { type SyntheticEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { captureFirstTouch } from '@/lib/attribution';
import { trackFunnelEvent } from '@/lib/funnel-events';
import Link from '@/components/safe-link';

type State = 'idle' | 'submitting' | 'success' | 'error';
export function ApplicationForm() {
  const [state, setState] = useState<State>('idle');
  const [message, setMessage] = useState('');
  const [length, setLength] = useState(0);
  const receipt = useRef<HTMLDivElement>(null);
  const errorNotice = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (state === 'success') receipt.current?.focus();
    if (state === 'error') errorNotice.current?.focus();
  }, [state]);
  const [diagnostic, setDiagnostic] = useState({
    score: '',
    decision: '',
    profile: '',
    source: 'website',
  });
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const timer = window.setTimeout(() => {
      const source = p.get('source') || 'website';
      trackFunnelEvent('application_viewed', source, '/apply');
      setDiagnostic({
        score: p.get('score') || '',
        decision: p.get('decision') || '',
        profile: /^[0-9a-f]{1,3}$/i.test(p.get('profile') || '')
          ? p.get('profile') || ''
          : '',
        source,
      });
    }, 0);
    captureFirstTouch();
    return () => window.clearTimeout(timer);
  }, []);
  async function submit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setState('submitting');
    setMessage('');
    const data = new FormData(event.currentTarget);
    const payload = Object.fromEntries(data.entries()) as Record<
      string,
      unknown
    >;
    payload.consent = data.get('consent') === 'on';
    payload.diagnosticScore = diagnostic.score;
    payload.decision = diagnostic.decision;
    payload.diagnosticProfile = diagnostic.profile;
    payload.source = diagnostic.source;
    Object.assign(payload, captureFirstTouch());
    try {
      const response = await fetch('/api/diagnostic-applications', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error || '提交失败');
      setState('success');
    } catch (error) {
      setState('error');
      setMessage(
        error instanceof Error &&
          !(error instanceof TypeError || error instanceof SyntaxError)
          ? error.message
          : '暂时无法确认提交结果。请检查网络，稍后重试，或通过电话联系我们。',
      );
    }
  }

  if (state === 'success')
    return (
      <div
        className="apply-panel apply-receipt"
        ref={receipt}
        tabIndex={-1}
        aria-live="polite"
      >
        <CheckCircle2 size={40} aria-hidden />
        <h2>申请已收到</h2>
        <p>
          蓝旗鱼会先了解你描述的问题、可用资料和负责人情况。适合继续时，我们会通过你留下的联系方式约
          30 分钟初步沟通。暂时不适合启动的项目，我们也会说明还缺哪些条件。
        </p>
        <Link href="/services#enterprise-consulting">
          返回企业咨询
          <ArrowRight size={18} aria-hidden />
        </Link>
      </div>
    );
  return (
    <form
      onSubmit={submit}
      className="apply-panel"
      aria-busy={state === 'submitting'}
      aria-label="企业 AI 业务诊断申请"
    >
      <p className="apply-required">
        以下内容均为必填。请勿提交密码、客户名单或商业机密。
      </p>
      {diagnostic.score && (
        <p className="apply-score">
          已附上你的自测结果 · {diagnostic.decision} {diagnostic.score}/100
        </p>
      )}
      <fieldset>
        <legend>联系人与企业</legend>
        <div className="apply-fields">
          <div>
            <label htmlFor="name">姓名</label>
            <input
              id="name"
              name="name"
              autoComplete="name"
              required
              maxLength={80}
            />
          </div>
          <div>
            <label htmlFor="company">企业或组织名称</label>
            <input
              id="company"
              name="company"
              autoComplete="organization"
              required
              maxLength={120}
            />
          </div>
          <div>
            <label htmlFor="contact">联系方式</label>
            <input
              id="contact"
              name="contact"
              required
              maxLength={160}
              placeholder="手机号、邮箱或微信任选一种"
            />
          </div>
          <div>
            <label htmlFor="role">你的职务</label>
            <input
              id="role"
              name="role"
              autoComplete="organization-title"
              required
              maxLength={80}
              placeholder="如厂长、运营负责人"
            />
          </div>
        </div>
      </fieldset>
      <fieldset>
        <legend>想解决的业务问题</legend>
        <div className="apply-fields">
          <div className="apply-wide">
            <label htmlFor="industry">行业与业务场景</label>
            <input
              id="industry"
              name="industry"
              required
              maxLength={80}
              placeholder="如工厂跟单、跨境电商售后"
            />
          </div>
          <div className="apply-wide">
            <label htmlFor="problem">描述一次具体情况</label>
            <p className="apply-hint" id="problem-tip">
              例如，跟单员每天要核对三张表才能回复交期。遇到临时插单，需要反复找车间确认，容易漏掉变更。
            </p>
            <textarea
              id="problem"
              name="problem"
              required
              rows={5}
              minLength={20}
              maxLength={2000}
              aria-describedby="problem-tip problem-limit"
              onChange={(event) =>
                setLength(event.currentTarget.value.trim().length)
              }
            />
            <p className="apply-count" id="problem-limit">
              <span>至少 20 个字</span>
              {length} / 2000
            </p>
          </div>
          <div>
            <label htmlFor="problemFrequency">多久遇到一次？</label>
            <select
              id="problemFrequency"
              name="problemFrequency"
              required
              defaultValue=""
            >
              <option value="" disabled>
                请选择
              </option>
              <option value="daily">每天或持续发生</option>
              <option value="weekly">每周发生</option>
              <option value="monthly">每月发生</option>
              <option value="occasional">偶发或尚未确认</option>
            </select>
          </div>
          <div>
            <label htmlFor="annualLossRange">每年的损失或商机约有多少？</label>
            <select
              id="annualLossRange"
              name="annualLossRange"
              required
              defaultValue=""
            >
              <option value="" disabled>
                请选择
              </option>
              <option value="over_200w">超过 200 万元</option>
              <option value="50w_200w">50–200 万元</option>
              <option value="10w_50w">10–50 万元</option>
              <option value="under_10w">低于 10 万元</option>
              <option value="unknown">尚未测算</option>
            </select>
          </div>
          <div>
            <label htmlFor="dataReadiness">现在有哪些可用资料？</label>
            <select
              id="dataReadiness"
              name="dataReadiness"
              required
              defaultValue=""
            >
              <option value="" disabled>
                请选择
              </option>
              <option value="ready">可提供脱敏样本并明确权限</option>
              <option value="partial">有数据，仍需整理或审批</option>
              <option value="unknown">不确定数据位置或质量</option>
              <option value="unavailable">当前无法提供真实数据</option>
            </select>
          </div>
          <div>
            <label htmlFor="ownerReadiness">谁能参与判断和验收？</label>
            <select
              id="ownerReadiness"
              name="ownerReadiness"
              required
              defaultValue=""
            >
              <option value="" disabled>
                请选择
              </option>
              <option value="committed">负责人能参与诊断、验收与决策</option>
              <option value="identified">已明确负责人，投入待确认</option>
              <option value="candidate">只有候选负责人</option>
              <option value="none">尚无业务负责人</option>
            </select>
          </div>
        </div>
      </fieldset>
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <div className="apply-notice">
        <p id="consent-description">
          蓝旗鱼会保存以上资料、评估条件与优先级、首次访问页面、引荐来源和活动参数，仅用于判断项目是否适合、安排人工审核、联系你和分析渠道效果。我们会记录同意时间和政策版本。你可按隐私政策申请访问、更正或删除记录。
        </p>
        <label className="apply-consent">
          <input
            type="checkbox"
            name="consent"
            required
            aria-describedby="consent-description"
          />
          <span>
            我已阅读并同意
            <Link href="/privacy" target="_blank" rel="noopener noreferrer">
              《隐私与数据处理政策》
            </Link>
          </span>
        </label>
      </div>
      {state === 'error' && (
        <p role="alert" ref={errorNotice} tabIndex={-1} className="apply-error">
          {message}
        </p>
      )}
      <div className="apply-actions">
        <button type="submit" disabled={state === 'submitting'}>
          {state === 'submitting' ? (
            <Loader2
              className="motion-safe:animate-spin"
              aria-hidden
              size={20}
            />
          ) : (
            <ArrowRight aria-hidden size={20} />
          )}
          {state === 'submitting' ? '正在提交' : '提交诊断申请'}
        </button>
        <p>提交后由团队审核，不会自动签约或收费。</p>
      </div>
    </form>
  );
}
