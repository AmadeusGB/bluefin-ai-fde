import Image from 'next/image';
import Link from 'next/link';
import ArticleLink from '@/components/safe-link';
import { ArrowDown, ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { company, founders, reports } from '@/lib/company';
import { PersonalWechatTrigger } from './personal-wechat-trigger';
import { StructuredData } from '@/components/structured-data';
import {
  organizationId,
  primaryServices,
  siteUrl,
  websiteId,
} from '@/lib/knowledge-graph';
import { TidalScene } from './tidal-scene';

/* finesse · register=brand · A=midnight+ice-blue · B=FangYuan · C=mosaic · D=swimming marlin · E=real-time 3D */
const services = [
  {
    name: '个人成长知识库',
    description:
      '装好 Codex 和 Obsidian，把零散的笔记、经历和想法整理成能随时调用的资料。',
    image: '/world/personal-knowledge-city-v1.webp',
    href: '/services/personal-knowledge',
  },
  {
    name: '深圳线下 AI 实战培训',
    description:
      '带上电脑，从第一次提问开始，现场练习 AI 出图、使用 Skills 和处理工作任务。',
    image: '/world/foundation-0912-0.webp',
    href: '/training',
  },
  {
    name: '工厂与电商 AI 咨询',
    description:
      '从跟单、报价或售后里挑一个费时的环节，梳理数据和分工，判断哪里值得先试。',
    image: '/world/enterprise-factory-ecommerce-v1.webp',
    href: '/services#enterprise-consulting',
  },
  {
    name: '协会商会 AI 会议合作',
    description:
      '根据会员企业的行业和问题，和主办方一起设计主题演讲、专题课或工作坊。',
    image: '/events/2026/kaiping-0905.webp',
    href: '/partners',
  },
];

const questions = [
  {
    q: '没写过代码，能学会用 AI 搭知识库吗？',
    a: '可以。先用你熟悉的资料练习，例如把几篇会议笔记整理成一份待办清单。蓝旗鱼会从安装 Codex 和 Obsidian、整理文件到调用已有笔记一步步带你做。',
    href: '/services/personal-knowledge',
    action: '了解知识库搭建',
  },
  {
    q: '深圳线下课要准备什么？怎么报名？',
    a: '准备一台能安装软件的电脑，想好一个希望现场解决的问题。通过微信说明你的基础和想练习的内容，再确认当期课程、时间、地点和费用。',
    href: '/training',
    action: '查看课程内容',
  },
  {
    q: '工厂或电商团队想试 AI，从哪里开始？',
    a: '先选一项经常重复的工作，记下每周做几次、每次花多久、谁检查结果。比如电商售后可以先看一批脱敏的退货原因，试着用 AI 分类，再由负责人复核。',
    href: '/services#enterprise-consulting',
    action: '查看咨询流程',
  },
  {
    q: '邀请蓝旗鱼到协会分享，需要提供哪些信息？',
    a: '提供活动城市、拟定日期、预计人数和会员所属行业，再举一两个参会者最关心的问题。团队会据此和你商量选题、时长和互动方式。',
    href: '/partners',
    action: '了解会议合作',
  },
];

export function Gateway() {
  return (
    <>
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': siteUrl + '/#home',
          name: '蓝旗鱼科技｜深圳 AI 培训、个人知识库与企业 AI 咨询',
          url: siteUrl + '/',
          inLanguage: 'zh-CN',
          isPartOf: { '@id': websiteId },
          publisher: { '@id': organizationId },
          about: primaryServices.map((item) => ({ '@id': item['@id'] })),
          hasPart: {
            '@type': 'FAQPage',
            '@id': siteUrl + '/#home-questions',
            name: '蓝旗鱼服务常见问题',
            mainEntity: questions.map(({ q, a }) => ({
              '@type': 'Question',
              name: q,
              acceptedAnswer: { '@type': 'Answer', text: a },
            })),
          },
        }}
      />
      <section className="bf-hero" aria-labelledby="home-title">
        <div className="tide" aria-hidden="true">
          <Image
            fill
            unoptimized
            className="tide-water"
            alt=""
            src="/world/ocean-night.webp"
          />
        </div>
        <TidalScene variant="hero" kind="marlin" />
        <div className="bf-wrap">
          <p className="bf-location">
            蓝旗鱼科技 <span /> 深圳
          </p>
          <h1 id="home-title">
            把 AI 用在
            <br />
            <em>每天的工作里。</em>
          </h1>
          <p className="bf-intro">
            从个人知识库搭建到深圳线下实战课，我们陪你上手 AI。
            <br />
            也为工厂、电商团队提供业务咨询，与协会商会合办主题活动。
          </p>
          <div className="bf-actions">
            <Link className="bf-button" href="#services">
              选择服务 <ArrowDown size={19} aria-hidden />
            </Link>
            <PersonalWechatTrigger />
          </div>
        </div>
      </section>

      <div className="bf-wrap">
        <section
          className="bf-offers"
          id="services"
          aria-labelledby="home-offers"
        >
          <div className="bf-section-line">
            <h2 id="home-offers">你想从哪里开始？</h2>
            <Link href="/services">
              服务总览 <ArrowRight aria-hidden size={19} />
            </Link>
          </div>
          <div className="bf-mosaic">
            {services.map((item) => (
              <Link key={item.href} href={item.href}>
                <div className="bf-photo">
                  <Image
                    src={item.image}
                    fill
                    alt=""
                    sizes="(max-width: 740px) 92vw, (max-width: 1400px) 55vw, 720px"
                  />
                </div>
                <div className="bf-offer-caption">
                  <h3>
                    {item.name}
                    <ArrowUpRight size={23} aria-hidden />
                  </h3>
                  <p>{item.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="bf-block" aria-labelledby="home-events">
          <div className="bf-section-line">
            <h2 id="home-events">在课堂与会场</h2>
            <Link href="/events">
              全部活动 <ArrowRight size={19} aria-hidden />
            </Link>
          </div>
          <div className="bf-events">
            <Link href="/events/salon-0919" className="bf-album">
              <Image
                fill
                src="/world/salon-0919-0.webp"
                sizes="(max-width: 860px) 92vw, 580px"
                alt="蓝旗鱼 AI 俱乐部线下分享沙龙合影"
              />
              <span>
                线下分享沙龙 · 现场相册 <ArrowUpRight size={19} aria-hidden />
              </span>
            </Link>
            <div className="bf-stories">
              {[...reports]
                .sort((a, b) => b.date.localeCompare(a.date))
                .map((report) => (
                  <Link key={report.slug} href={`/news/${report.slug}`}>
                    <p>
                      <time dateTime={report.date}>
                        {report.date.replaceAll('-', '.')}
                      </time>
                      　{report.city}
                    </p>
                    <h3>{report.title}</h3>
                    <p>{report.source}报道</p>
                    <ArrowUpRight size={22} aria-hidden />
                  </Link>
                ))}
            </div>
          </div>
        </section>

        <section className="bf-block" aria-labelledby="home-theory">
          <div className="bf-section-line">
            <h2 id="home-theory">大向的实践笔记</h2>
            <Link href="/knowledge">
              进入知识库 <ArrowRight size={19} aria-hidden />
            </Link>
          </div>
          <ArticleLink
            className="bf-theory"
            href="/library/daxiang-ai-production-system.html"
          >
            <div>
              <p>刘向（大向） · 公开版 V0.3</p>
              <h3>大向未来AI生产系统理论</h3>
              <p>
                人换了公司，能力能不能带走？
                <br />
                公司换了人，工作能不能接上？
              </p>
              <span>
                阅读全文 <ArrowRight size={19} aria-hidden />
              </span>
            </div>
            <Image
              src="/world/founder.webp"
              alt="蓝旗鱼科技创始人刘向（大向）"
              width={700}
              height={930}
              sizes="(max-width: 740px) 90vw, 500px"
            />
          </ArticleLink>
        </section>

        <section className="bf-block" aria-labelledby="home-people">
          <div className="bf-section-line">
            <h2 id="home-people">认识蓝旗鱼</h2>
            <Link href="/about">
              关于公司 <ArrowRight size={19} aria-hidden />
            </Link>
          </div>
          <p className="bf-team-intro">
            {company.legalName}成立于{company.founded}
            ，在深圳办公，主要服务粤港澳大湾区和北京。
          </p>
          <div className="bf-people">
            {founders.map((person) => (
              <Link key={person.slug} href={`/founders/${person.slug}`}>
                <Image
                  src={person.image}
                  alt=""
                  width={person.width}
                  height={person.height}
                  sizes="96px"
                />
                <div>
                  <h3>{person.name}</h3>
                  <p>{person.role}</p>
                </div>
                <ArrowUpRight size={20} aria-hidden />
              </Link>
            ))}
          </div>
        </section>

        <section className="bf-block bf-faq" aria-labelledby="home-questions">
          <div className="bf-section-line">
            <h2 id="home-questions">常见问题</h2>
            <Link href="/answers">
              更多问答 <ArrowRight size={19} aria-hidden />
            </Link>
          </div>
          <div>
            {questions.map((item) => (
              <details key={item.q}>
                <summary>
                  {item.q}
                  <Plus size={22} aria-hidden />
                </summary>
                <p>{item.a}</p>
                <Link href={item.href}>
                  {item.action} <ArrowRight size={17} aria-hidden />
                </Link>
              </details>
            ))}
          </div>
        </section>

        <section className="bf-outro" aria-labelledby="home-contact">
          <div>
            <h2 id="home-contact">有件事，想试试用 AI 做？</h2>
            <p>告诉我们现在怎么做，最花时间的是哪一步。</p>
          </div>
          <div className="bf-actions">
            <Link href="/contact" className="bf-button">
              联系蓝旗鱼 <ArrowUpRight size={20} aria-hidden />
            </Link>
            <a href={`tel:${company.phone}`}>{company.phone}</a>
          </div>
        </section>
      </div>
    </>
  );
}
