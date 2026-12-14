'use client';

import { TidalScene } from '@/components/world/tidal-scene';
import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import Link from '@/components/safe-link';

const topics = [
  '全部',
  '个人成长',
  '线下培训',
  '工厂与电商',
  '协会商会',
  '项目决策',
  '落地实施',
  '工具模板',
  '理论研究',
] as const;
type Topic = (typeof topics)[number];

export type LibraryEntry = {
  topic: Exclude<Topic, '全部'>;
  title: string;
  href: string;
  summary: string;
  keywords?: string;
  feature?: { byline: string; version: string };
};

function normalize(text: string) {
  return text.normalize('NFKC').toLowerCase().replace(/[\s+]/g, '');
}

export function KnowledgeBrowser({
  title,
  entries,
}: {
  title: string;
  entries: LibraryEntry[];
}) {
  const input = useRef<HTMLInputElement>(null);
  const [topic, setTopic] = useState<Topic>('全部');
  const [query, setQuery] = useState('');
  const terms = query
    .split(/[\s+＋]+/)
    .map(normalize)
    .filter(Boolean);
  const matching = entries.filter((item) => {
    if (topic !== '全部' && topic !== item.topic) return false;
    if (!terms.length) return true;
    const text = normalize(
      [
        item.title,
        item.topic,
        item.summary,
        item.feature?.byline,
        item.feature?.version,
        item.keywords,
      ].join(' '),
    );
    return terms.every((term) => text.includes(term));
  });

  function reset() {
    setTopic('全部');
    setQuery('');
    input.current?.focus();
  }

  return (
    <>
      <div className="library-intro ocean-intro">
        <TidalScene kind="pages" />
        <div>
          <h1>{title}</h1>
          <p>从搭建个人知识库，到为企业选出第一个 AI 项目。</p>
        </div>
        <search className="library-search" aria-label="知识库">
          <Search size={22} aria-hidden />
          <input
            ref={input}
            type="search"
            autoComplete="off"
            aria-label="搜索知识库"
            aria-controls="library-results"
            placeholder="搜索知识库、培训、FDE…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button
              type="button"
              aria-label="清空搜索"
              onClick={() => {
                setQuery('');
                input.current?.focus();
              }}
            >
              <X size={20} aria-hidden />
            </button>
          )}
        </search>
      </div>
      <fieldset className="library-topics" aria-label="按主题筛选">
        {topics.map((option) => (
          <button
            type="button"
            key={option}
            aria-pressed={option === topic}
            aria-controls="library-results"
            onClick={() => setTopic(option)}
          >
            {option}
          </button>
        ))}
      </fieldset>
      <div className="library-status">
        <output aria-live="polite" aria-atomic="true">
          {topic === '全部' ? '全部内容' : topic} · {matching.length} 条
        </output>
        {(query || topic !== '全部') && (
          <button type="button" onClick={reset}>
            重置筛选
          </button>
        )}
      </div>
      <ul id="library-results" aria-label="知识库目录">
        {matching.map(
          ({ title: name, summary, href, topic: category, feature }) => (
            <li key={href}>
              {feature ? (
                <Link className="library-feature" href={href}>
                  <span>
                    {feature.byline} · 原创理论 · {feature.version}
                  </span>
                  <h2>{name}</h2>
                  <p>{summary}</p>
                  <strong>
                    阅读全文 <ArrowRight aria-hidden size={19} />
                  </strong>
                </Link>
              ) : (
                <Link className="library-entry" href={href}>
                  <span>{category}</span>
                  <h2>{name}</h2>
                  <p>{summary}</p>
                  <ArrowUpRight size={22} aria-hidden />
                </Link>
              )}
            </li>
          ),
        )}
      </ul>
      {!matching.length && (
        <div className="library-empty">
          <h2>没有找到匹配的内容</h2>
          <p>试试更短的关键词，例如「报价」「出图」或「交接」。</p>
          <button type="button" onClick={reset}>
            查看全部内容
          </button>
        </div>
      )}
    </>
  );
}
