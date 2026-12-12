import { Link } from 'react-router-dom';

import { spaces } from '@/shared/content/site';
import { ArrowUpRight } from '@/shared/ui/icons';
import { Container } from '@/shared/ui/container';
import { Reveal } from '@/shared/ui/reveal';

const palette = {
  green: 'bg-park-green text-cream hover:bg-park-green-deep',
  red: 'bg-park-red text-cream hover:bg-[#b81a1c]',
  ink: 'bg-ink text-cream hover:bg-ink-2',
  white: 'bg-white text-ink hover:bg-cream',
};

export function SpacesSection() {
  return (
    <section id="spaces" className="section-pad bg-cream pt-4 md:pt-6">
      <Container>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <Reveal>
            <p className="eyebrow mb-3 flex items-center gap-2 text-muted">
              <span className="size-1.5 rounded-full bg-park-red" />
              06 — Другие пространства
            </p>
            <h2 className="display text-[clamp(1.6rem,2.6vw,2.2rem)]">Куда ещё сходить</h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-[320px] text-xs leading-relaxed text-muted">
              Четыре пространства одного учреждения — от тихого Детского парка до туристского центра Пензы.
            </p>
          </Reveal>
        </div>

        <div className="mt-8 space-y-1.5">
          {spaces.map((space, index) => (
            <Reveal key={space.id} delay={index * 80} variant="fade">
              <Link
                to={space.href}
                className={`group relative flex w-full flex-col justify-between gap-3 overflow-hidden px-5 py-5 transition-all duration-[650ms] ease-[cubic-bezier(.22,1,.36,1)] lg:w-[var(--bar-width)] lg:hover:w-full sm:flex-row sm:items-center sm:gap-6 sm:px-7 sm:py-6 ${palette[space.color]}`}
                style={{ ['--bar-width' as string]: `${space.width}%` }}
              >
                <span
                  className="absolute inset-y-0 left-0 -z-10 transition-all duration-700 group-hover:opacity-20"
                  style={{ width: '100%', background: 'linear-gradient(90deg, rgba(255,255,255,.08), transparent 60%)' }}
                />
                <span className="flex items-center gap-4 sm:w-[28%]">
                  <span className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] opacity-55">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[0.5625rem] uppercase tracking-[0.16em] opacity-55">
                      {space.label} · {space.route}
                    </span>
                    <span className="mt-0.5 block text-[0.75rem] opacity-75">{space.description}</span>
                  </span>
                </span>

                <span className="display flex-1 text-[clamp(1.15rem,2.2vw,1.7rem)] transition-transform duration-500 group-hover:translate-x-2">
                  {space.title}
                </span>

                <span className="flex items-center justify-between gap-4 sm:justify-end">
                  <span className="hidden max-w-[220px] -translate-x-3 text-right text-[0.6875rem] leading-snug opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-70 lg:block">
                    {space.label} · маршрут {space.route}
                  </span>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-current/35 transition-all duration-500 group-hover:rotate-45 group-hover:border-current group-hover:bg-current/10">
                    <ArrowUpRight className="size-4" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <p className="mt-4 text-right font-mono text-[0.5rem] uppercase tracking-[0.18em] text-muted/70">
          Наведите на строку — она раскроется
        </p>
      </Container>
    </section>
  );
}
