import type { Metadata } from 'next';
import { Gateway } from '@/components/world/gateway';
import { WorldShell } from '@/components/world/shell';
import './home.css';

export const metadata: Metadata = {
  title: { absolute: '蓝旗鱼科技｜深圳 AI 培训、个人知识库与企业 AI 咨询' },
  description:
    '深圳市蓝旗鱼科技有限公司提供Codex+Obsidian个人知识库成长系统、深圳线下AI实战培训、工厂与电商企业AI业务梳理咨询，以及协会商会AI会议合作。',
  alternates: {
    canonical: '/',
    types: {
      'application/json': '/api/content-index',
      'application/ld+json': '/api/knowledge-graph',
      'text/plain': '/llms.txt',
    },
  },
};

export default function Page() {
  return (
    <WorldShell back={false} variant="soft">
      <Gateway />
    </WorldShell>
  );
}
