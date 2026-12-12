import { createElement, type CSSProperties } from 'react';

import { useInView } from '@/shared/ui/reveal';

type SplitTextProps = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
};

export function SplitText({ text, className = '', delay = 0, stagger = 42, as = 'h2' }: SplitTextProps) {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.25 });
  const words = text.split(' ');

  return createElement(
    as,
    { ref, className: `split ${inView ? 'is-in' : ''} ${className}` },
    words.map((word, index) => (
      <span className="split-word" key={`${word}-${index}`}>
        <span style={{ '--w-delay': `${delay + index * stagger}ms` } as CSSProperties}>
          {word}
          {index < words.length - 1 ? '\u00A0' : ''}
        </span>
      </span>
    )),
  );
}
