import { SceneSwitch } from '@/components/world/scene-switch';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Phone } from 'lucide-react';
import { PersonalWechatTrigger } from '@/components/world/personal-wechat-trigger';
import { company } from '@/lib/company';
import '@/app/services/service-detail.css';

type HeroProps = {
  label: string;
  title: ReactNode;
  description: string;
  image: string;
  alt: string;
  source?: { href: string; title: string };
  action: { href: string; title: string };
  secondary: { href: string; title: string };
  id?: string;
  model?: 'network' | 'orbit' | 'pages';
};

export function ServiceIntro({
  label,
  title,
  description,
  image,
  alt,
  source,
  action,
  secondary,
  model,
  id,
}: HeroProps) {
  const visual = (
    <figure className={source ? 'offer-visual offer-photo' : 'offer-visual'}>
      <Image
        src={image}
        alt={alt}
        fill
        sizes="(max-width: 840px) 100vw, (max-width: 1330px) 48vw, 610px"
        loading={id ? 'lazy' : 'eager'}
      />
      {source && (
        <figcaption>
          <Link href={source.href}>
            {source.title}
            <ArrowUpRight aria-hidden size={17} />
          </Link>
        </figcaption>
      )}
    </figure>
  );
  const Heading = id ? 'h2' : 'h1';
  return (
    <section className="offer-intro" id={id} aria-label={label}>
      <div>
        <p className="offer-kicker">{label}</p>
        <Heading className="offer-title">{title}</Heading>
        <p className="offer-summary">{description}</p>
        <div className="offer-actions">
          <Link className="offer-button" href={action.href}>
            {action.title}
            <ArrowUpRight aria-hidden size={20} />
          </Link>
          <Link className="offer-link" href={secondary.href}>
            {secondary.title}
            <ArrowUpRight aria-hidden size={18} />
          </Link>
        </div>
      </div>
      {!model ? (
        visual
      ) : (
        <SceneSwitch kind={model} caption={source ? '现场照片' : '知识之城'}>
          {visual}
        </SceneSwitch>
      )}
    </section>
  );
}

export function ServiceSteps({
  label,
  title,
  steps,
  id,
  children,
}: {
  label: string;
  title: string;
  steps: readonly (readonly [string, string])[];
  id?: string;
  children?: ReactNode;
}) {
  return (
    <section className="offer-section offer-split" id={id}>
      <div>
        <p className="offer-kicker">{label}</p>
        <h2 className="offer-subtitle">{title}</h2>
        {children}
      </div>
      <ol className="offer-steps">
        {steps.map(([name, text], index) => (
          <li key={name}>
            <span aria-hidden>{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ServiceContact({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="offer-contact" id="consult">
      <div>
        <h2 className="offer-subtitle">{title}</h2>
        <p className="offer-summary">{children}</p>
      </div>
      <div className="offer-channels">
        <PersonalWechatTrigger />
        <a href={`tel:${company.phone}`} className="offer-phone">
          <Phone aria-hidden size={17} />
          {company.phone}
        </a>
        <Link className="offer-link" href="/contact">
          全部联系方式
          <ArrowUpRight aria-hidden size={17} />
        </Link>
      </div>
    </section>
  );
}
