import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';

import { Acorn } from '@/shared/ui/icons';

type LogoProps = {
  tone?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
};

export function Logo({ tone = 'dark', compact = false, className = '' }: LogoProps) {
  const color = tone === 'light' ? 'text-cream' : 'text-ink';

  return (
    <Link to="/" className={`group inline-flex items-center gap-3 ${color} ${className}`} aria-label="Парк Белинского — на главную">
      <span className="relative grid size-10 shrink-0 place-items-center border border-current/30 transition-colors duration-500 group-hover:border-park-red">
        <Acorn
          className="size-5 transition-transform duration-700 group-hover:-rotate-12"
          style={{ '--acorn-vein': '#d41f21' } as CSSProperties}
        />
      </span>
      {!compact && (
        <span className="flex flex-col gap-0.5">
          <span className="font-display text-[0.8125rem] font-semibold uppercase leading-none tracking-[0.14em]">
            Парк Белинского
          </span>
          <span className="font-mono text-[0.5625rem] uppercase leading-none tracking-[0.22em] opacity-60">
            Пенза · с 1821 года
          </span>
        </span>
      )}
    </Link>
  );
}
