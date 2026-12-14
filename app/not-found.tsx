import Link from 'next/link';
import { WorldShell } from '@/components/world/shell';

export default function NotFound() {
  return (
    <WorldShell back={false}>
      <section className="page-heading">
        <p className="micro accent">404</p>
        <h1>这个页面找不到了</h1>
        <p className="intro">可以回首页选择服务，或到知识库搜索想看的文章。</p>
        <div className="flex flex-wrap gap-x-4">
          <Link className="bf-back" href="/">
            返回蓝旗鱼首页
          </Link>
          <Link className="bf-back" href="/knowledge">
            搜索知识库
          </Link>
        </div>
      </section>
    </WorldShell>
  );
}
