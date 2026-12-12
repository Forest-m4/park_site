import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'red' | 'green' | 'cream' | 'ink' | 'outline-cream' | 'outline-ink';

type ChipLinkProps = {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: Variant;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
};

const variants: Record<Variant, string> = {
  red: 'bg-park-red text-cream hover:bg-[#b81a1c]',
  green: 'bg-park-green text-cream hover:bg-park-green-deep',
  cream: 'bg-cream text-ink hover:bg-white',
  ink: 'bg-ink text-cream hover:bg-ink-2',
  'outline-cream': 'border border-cream/45 text-cream hover:border-cream hover:bg-cream hover:text-ink',
  'outline-ink': 'border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-cream',
};

export function ChipLink({
  children,
  to,
  href,
  variant = 'ink',
  className = '',
  onClick,
  ariaLabel,
}: ChipLinkProps) {
  const classes = `magnetic inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[0.8125rem] font-medium tracking-wide ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={classes} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </a>
  );
}
