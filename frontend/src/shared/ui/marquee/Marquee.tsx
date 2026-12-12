import type { CSSProperties, ReactNode } from 'react';

type MarqueeProps = {
  children: ReactNode;
  className?: string;
  duration?: number;
  reverse?: boolean;
};

export function Marquee({ children, className = '', duration = 32, reverse = false }: MarqueeProps) {
  return (
    <div className={`marquee overflow-hidden ${className}`}>
      <div
        className="marquee-track"
        style={
          {
            '--marquee-duration': `${duration}s`,
            animationDirection: reverse ? 'reverse' : 'normal',
          } as CSSProperties
        }
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
