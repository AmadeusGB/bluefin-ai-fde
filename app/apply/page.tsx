import { TidalScene } from '@/components/world/tidal-scene';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Phone } from 'lucide-react';
import { ApplicationForm } from '@/components/application-form';
import { WorldShell } from '@/components/world/shell';
import { company } from '@/lib/company';
import './application.css';

export const metadata: Metadata = {
  title: '申请企业 AI 业务诊断',
  description:
    '向蓝旗鱼科技说明工厂、电商或其他业务遇到的问题。了解初次沟通、付费现场诊断的区别，填写业务情况和联系方式。',
  alternates: { canonical: '/apply' },
};

export default function Page() {
  return (
    <WorldShell>
      <div className="bf-application">
        <header className="apply-guide compact-intro">
          <TidalScene variant="compact" kind="orbit" />
          <p>企业 AI 业务诊断申请</p>
          <h1>哪一步最费时间？</h1>
          <p>
            挑一件经常发生的事，说明谁在做、现在怎么做、出了什么问题。如果还没算过损失，直接选“尚未测算”即可。
          </p>
          <div>
            <h2>提交后怎么安排？</h2>
            <p>
              蓝旗鱼会先看业务问题、资料和负责人情况。如果适合继续，我们会联系你安排
              30 分钟初步沟通。
            </p>
            <p>
              初次沟通用于确认需求。需要付费现场诊断时，双方会另行书面确认范围、周期和报价。
            </p>
            <Link href="/field-diagnostic">
              了解现场诊断内容
              <ArrowUpRight aria-hidden size={18} />
            </Link>
          </div>
          <a href={`tel:${company.phone}`}>
            <Phone aria-hidden size={17} />
            {company.phone}
          </a>
        </header>
        <ApplicationForm />
      </div>
    </WorldShell>
  );
}
