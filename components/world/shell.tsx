import { CardDepth } from './card-depth';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { company } from '@/lib/company';
import { Navigation as WorldHeader } from './navigation';

export { WorldHeader };

const groups = [
  [
    '服务',
    [
      ['个人知识库', '/services/personal-knowledge'],
      ['深圳 AI 培训', '/training'],
      ['工厂与电商咨询', '/services#enterprise-consulting'],
      ['协会商会合作', '/partners'],
    ],
  ],
  [
    '学习与实践',
    [
      ['AI 实战知识库', '/knowledge'],
      ['实用工具', '/tools'],
      ['项目摘要', '/evidence/cases'],
      ['常见问题', '/answers'],
    ],
  ],
  [
    '蓝旗鱼科技',
    [
      ['关于我们', '/about'],
      ['创始团队', '/founders'],
      ['活动与报道', '/events'],
      ['品牌资料', '/brand'],
    ],
  ],
] as const;

export function WorldFooter() {
  return (
    <footer className="bf-footer">
      <CardDepth />
      <div className="current-floor" aria-hidden="true">
        <svg viewBox="0 0 1240 95" preserveAspectRatio="none" fill="none">
          {Array.from({ length: 20 }, (_, i) => (
            <path
              key={i}
              d={`M-10 ${29 + i * 1.5} C220 ${130 - i * 4.4} 430 ${-70 + 5.3 * i} 690 ${44 + i * 1.4} S1090 ${4 + i * 4.4} 1250 ${45 - i * 0.95}`}
            />
          ))}
        </svg>
      </div>
      <div className="bf-footer-body">
        <div className="bf-footer-contact">
          <Link href="/contact">
            联系蓝旗鱼 <ArrowUpRight size={20} aria-hidden />
          </Link>
          <a href={`tel:${company.phone}`}>{company.phone}</a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <address>{company.address.display}</address>
        </div>
        {groups.map(([name, items]) => (
          <nav aria-label={name} key={name}>
            <strong>{name}</strong>
            {items.map(([title, url]) => (
              <Link key={url} href={url}>
                {title}
              </Link>
            ))}
          </nav>
        ))}
      </div>
      <div className="bf-legal">
        <span>© 2026 {company.legalName}</span>
        <Link href="/privacy">隐私说明</Link>
        <Link href="/editorial-policy">内容政策</Link>
      </div>
    </footer>
  );
}

export function WorldBackLink() {
  return (
    <Link className="bf-back" href="/">
      <ArrowLeft size={19} aria-hidden /> 返回蓝旗鱼首页
    </Link>
  );
}

export function WorldShell({
  children,
  back = true,
  variant = 'default',
}: {
  children: React.ReactNode;
  back?: boolean;
  variant?: 'default' | 'soft' | 'members';
}) {
  return (
    <div
      className={`world-page${variant === 'soft' ? ' bf-home' : variant === 'members' ? ' cosmic-members cosmic-shell' : ''}`}
    >
      <WorldHeader />
      <main id="main-content" className="world-main">
        {back && <WorldBackLink />}
        {children}
      </main>
      <WorldFooter />
    </div>
  );
}
