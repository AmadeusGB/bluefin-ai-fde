'use client';

import { useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { PersonalWechatTrigger } from './personal-wechat-trigger';

const guides = [
  [
    '个人知识库',
    '我想搭个人知识库，电脑系统是____。我常用____记录资料，最希望 AI 帮我____。',
  ],
  [
    '深圳培训',
    '我想了解深圳线下 AI 课。我目前用过____，想现场练习____。方便参加的时间是____。',
  ],
  [
    '企业咨询',
    '我们做____，目前由____负责____。这项工作每周大约花____小时，最想改善的是____。',
  ],
  [
    '会议合作',
    '我们是____，计划在____月于____举办一场 AI 活动。预计____人参加，会员最关心____。',
  ],
] as const;

export function ContactGuide() {
  const [selected, setSelected] = useState(0);
  const [status, setStatus] = useState<'ready' | 'copied' | 'manual'>('ready');
  const template = useRef<HTMLParagraphElement>(null);
  async function copyTemplate() {
    try {
      await navigator.clipboard.writeText(guides[selected][1]);
      setStatus('copied');
    } catch {
      if (template.current)
        window.getSelection()?.selectAllChildren(template.current);
      setStatus('manual');
    }
  }
  return (
    <section className="consult-guide" aria-label="微信咨询模板">
      <fieldset aria-label="咨询方向">
        {guides.map(([topic], i) => (
          <button
            key={topic}
            type="button"
            aria-pressed={selected === i}
            onClick={() => {
              setSelected(i);
              setStatus('ready');
            }}
          >
            {topic}
          </button>
        ))}
      </fieldset>
      <p ref={template} aria-live="polite">
        {guides[selected][1]}
      </p>
      <div className="consult-actions">
        <PersonalWechatTrigger />
        <button type="button" onClick={copyTemplate}>
          {status === 'copied' ? (
            <Check size={18} aria-hidden />
          ) : (
            <Copy size={18} aria-hidden />
          )}
          {status === 'copied' ? '已复制' : '复制咨询模板'}
        </button>
      </div>
      <output className="consult-note">
        {status === 'manual'
          ? '请选中上面的文字复制，再粘贴到微信。'
          : status === 'copied'
            ? '已复制到剪贴板。粘贴到微信、填好空白后再发送。'
            : '可复制这段话，在微信中补充信息后发送。'}
      </output>
    </section>
  );
}
