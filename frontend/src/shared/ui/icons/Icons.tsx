import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  viewBox: '0 0 24 24',
};

export function ArrowUpRight({ className = 'size-4', ...props }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden {...props}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function ArrowRight({ className = 'size-4', ...props }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden {...props}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowLeft({ className = 'size-4', ...props }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden {...props}>
      <path d="M20 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

export function Plus({ className = 'size-4', ...props }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function Check({ className = 'size-4', ...props }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden {...props}>
      <path d="m5 13 4 4L19 7" />
    </svg>
  );
}

export function Close({ className = 'size-4', ...props }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function Search({ className = 'size-4', ...props }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden {...props}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  );
}

export function MapPin({ className = 'size-4', ...props }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden {...props}>
      <path d="M12 21s7-6.4 7-11a7 7 0 1 0-14 0c0 4.6 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

export function Phone({ className = 'size-4', ...props }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden {...props}>
      <path d="M7.2 3.8 9.6 8l-1.9 1.9a12.5 12.5 0 0 0 6.4 6.4L16 14.4l4.2 2.4a1.5 1.5 0 0 1 .7 1.6l-.6 2A1.8 1.8 0 0 1 18.6 22 16.6 16.6 0 0 1 2 5.4 1.8 1.8 0 0 1 3.6 3.7l2-.6a1.5 1.5 0 0 1 1.6.7Z" />
    </svg>
  );
}

export function Calendar({ className = 'size-4', ...props }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden {...props}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" />
      <path d="M3.5 9.5h17M8 3.5V7M16 3.5V7" />
    </svg>
  );
}

export function Clock({ className = 'size-4', ...props }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5.2l3.2 2" />
    </svg>
  );
}

export function Ticket({ className = 'size-4', ...props }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden {...props}>
      <path d="M4 8.5V6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5v2a2 2 0 0 0 0 7v2a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5v-2a2 2 0 0 0 0-7Z" />
      <path d="M14 5v14" strokeDasharray="2 3" />
    </svg>
  );
}

export function Download({ className = 'size-4', ...props }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden {...props}>
      <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19h14" />
    </svg>
  );
}

export function MenuIcon({ className = 'size-4', ...props }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden {...props}>
      <path d="M4 8h16M4 16h16" />
    </svg>
  );
}

export function Acorn({ className = 'size-6', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden {...props}>
      <path
        d="M12 2.6c-4.9 2.2-7.4 5.2-7.4 8.3 0 3 2.4 5.5 7.4 10.5 5-5 7.4-7.5 7.4-10.5 0-3.1-2.5-6.1-7.4-8.3Z"
        fill="currentColor"
      />
      <path d="M12 6.4v11.4" stroke="var(--acorn-vein, #d41f21)" strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M5.4 9.4c1.8-1.5 4-2.2 6.6-2.2s4.8.7 6.6 2.2"
        stroke="var(--acorn-vein, #d41f21)"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}
