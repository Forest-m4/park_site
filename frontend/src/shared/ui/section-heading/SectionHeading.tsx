import type { ReactNode } from 'react';

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, action, className = '' }: SectionHeadingProps) {
  return (
    <div className={`flex flex-col justify-between gap-5 md:flex-row md:items-end ${className}`}>
      <div>
        <p className="eyebrow mb-3 flex items-center gap-2 text-muted">
          <span className="size-1.5 rounded-full bg-park-red" />
          {eyebrow}
        </p>
        <h2 className="display text-[clamp(1.65rem,2.8vw,2.35rem)]">{title}</h2>
        {description && <p className="mt-3 max-w-[560px] text-sm leading-relaxed text-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}
