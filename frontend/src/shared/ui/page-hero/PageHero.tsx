import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

import { Container } from '@/shared/ui/container';
import { Acorn } from '@/shared/ui/icons';
import { SplitText } from '@/shared/ui/split-text';

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  image?: string;
  tone?: 'cream' | 'ink';
  breadcrumb: string;
  children?: ReactNode;
  meta?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  tone = 'cream',
  breadcrumb,
  children,
  meta,
}: PageHeroProps) {
  const dark = tone === 'ink';

  return (
    <section className={`relative overflow-hidden ${dark ? 'bg-ink text-cream' : 'bg-cream text-ink'}`}>
      {image && (
        <>
          <img src={image} alt="" className="absolute inset-0 size-full object-cover opacity-40" />
          <div className={`absolute inset-0 ${dark ? 'bg-gradient-to-r from-ink via-ink/85 to-ink/30' : 'bg-gradient-to-r from-cream via-cream/85 to-cream/20'}`} />
        </>
      )}
      <div className={`absolute inset-0 opacity-[0.05] dot-grid ${dark ? 'mix-blend-screen' : ''}`} />
      <div className="grain absolute inset-0 opacity-60" />

      <Container className="relative pb-14 pt-[124px] sm:pb-16 lg:pt-[150px]">
        <nav className="flex items-center gap-2 font-mono text-[0.5625rem] uppercase tracking-[0.16em] opacity-55" aria-label="Хлебные крошки">
          <Link to="/" className="transition-colors hover:text-park-red">
            Главная
          </Link>
          <span>/</span>
          <span className="opacity-80">{breadcrumb}</span>
        </nav>

        <p className="eyebrow mt-8 flex items-center gap-2 text-park-red">
          <Acorn className="size-3.5" />
          {eyebrow}
        </p>
        <SplitText as="h1" text={title} className="mt-3 display max-w-[1000px] text-[clamp(2rem,4.2vw,3.4rem)]" delay={60} />
        {description && (
          <p className={`mt-5 max-w-[680px] text-[0.9375rem] leading-relaxed sm:text-[1.0625rem] ${dark ? 'text-cream/70' : 'text-muted'}`}>
            {description}
          </p>
        )}
        {meta && <p className="mt-4 font-mono text-[0.5625rem] uppercase tracking-[0.16em] opacity-45">{meta}</p>}
        {children && <div className="mt-7">{children}</div>}
      </Container>
    </section>
  );
}
