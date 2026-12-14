'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

const primary = [
  ['首页', '/'],
  ['服务总览', '/services'],
  ['深圳培训', '/training'],
  ['知识库', '/knowledge'],
  ['活动与报道', '/events'],
  ['关于蓝旗鱼', '/about'],
] as const;
const more = [
  ['个人知识库', '/services/personal-knowledge'],
  ['企业咨询', '/services#enterprise-consulting'],
  ['会议合作', '/partners'],
  ['创始团队', '/founders'],
  ['常见问题', '/answers'],
  ['联系我们', '/contact'],
] as const;

export function Navigation() {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  function close() {
    if (menu.current) menu.current.open = false;
  }
  useEffect(() => {
    close();
    function onEscape(e: KeyboardEvent) {
      if (e.key !== 'Escape' || !menu.current?.open) return;
      close();
      menu.current.querySelector('summary')?.focus();
    }
    function onOutside(e: Event) {
      if (e.target instanceof Node && !menu.current?.contains(e.target))
        close();
    }
    document.addEventListener('keydown', onEscape);
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    return () => {
      document.removeEventListener('keydown', onEscape);
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
    };
  }, [path]);
  function entry([title, url]: readonly [string, string]) {
    return (
      <Link
        key={url}
        href={url}
        aria-current={path === url ? 'page' : undefined}
        data-section={
          url !== '/' && path.startsWith(url + '/') ? 'active' : undefined
        }
        onClick={close}
      >
        {title}
      </Link>
    );
  }
  return (
    <header className="bf-nav">
      <Link href="/" className="bf-wordmark" aria-label="蓝旗鱼科技，返回首页">
        <Image
          src="/brand/bluefin-logo-lockup.png"
          alt="蓝旗鱼AI · 探索 · 实践 · 共创"
          width={1800}
          height={524}
          sizes="144px"
          priority
        />
      </Link>
      <nav className="bf-primary" aria-label="主导航">
        {primary.map(entry)}
      </nav>
      <Link className="bf-contact-link" href="/contact">
        预约咨询 <ArrowUpRight size={19} aria-hidden />
      </Link>
      <details ref={menu} className="bf-menu">
        <summary aria-label="网站导航">
          <Menu size={24} aria-hidden />
          <X size={24} aria-hidden />
        </summary>
        <nav aria-label="移动导航">
          {primary.map(entry)}
          {more.map(entry)}
        </nav>
      </details>
    </header>
  );
}
