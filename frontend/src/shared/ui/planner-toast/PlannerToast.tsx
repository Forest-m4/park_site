import { useEffect, useRef } from 'react';

import { usePlan } from '@/shared/lib/planner';

export function PlannerToast() {
  const { count } = usePlan();
  const ref = useRef<HTMLDivElement | null>(null);
  const previous = useRef(count);

  useEffect(() => {
    if (count === previous.current) return;
    previous.current = count;

    const node = ref.current;
    if (!node) return;

    node.classList.remove('is-visible');
    // restart the entrance animation on every change
    void node.offsetWidth;
    node.classList.add('is-visible');

    const timer = window.setTimeout(() => node.classList.remove('is-visible'), 2600);
    return () => window.clearTimeout(timer);
  }, [count]);

  return (
    <div
      ref={ref}
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 left-1/2 z-[65] -translate-x-1/2 opacity-0 transition-all duration-500 data-[visible=true]:opacity-100 [&.is-visible]:translate-y-0 [&.is-visible]:opacity-100 translate-y-6"
    >
      <div className="flex items-center gap-3 border border-cream/20 bg-ink px-5 py-3 text-cream shadow-[0_18px_50px_rgba(20,22,17,.35)]">
        <span className="grid size-7 place-items-center rounded-full bg-park-red text-[11px] font-semibold">{count}</span>
        <span className="text-sm">
          {count === 1 ? 'Аттракцион добавлен в план' : count > 1 ? `В плане визита: ${count}` : 'План визита очищен'}
        </span>
        <a className="eyebrow ml-2 border-b border-cream/40 pb-0.5 text-cream/80" href="/attractions#planner">
          Открыть
        </a>
      </div>
    </div>
  );
}
