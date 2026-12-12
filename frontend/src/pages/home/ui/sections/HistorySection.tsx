import { Link } from 'react-router-dom';

import { useParallax } from '@/shared/lib/useParallax';
import { Container } from '@/shared/ui/container';
import { ArrowUpRight } from '@/shared/ui/icons';
import { Reveal } from '@/shared/ui/reveal';
import { SplitText } from '@/shared/ui/split-text';

export function HistorySection() {
  const mainRef = useParallax<HTMLImageElement>(0.08, 1.08);

  return (
    <section id="renovation" className="section-pad relative overflow-hidden bg-white">
      <span className="pointer-events-none absolute -right-6 top-8 hidden select-none font-display text-[13rem] leading-none text-ink/[0.035] lg:block">
        1821
      </span>

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] xl:gap-16">
          <Reveal variant="left" threshold={0.1}>
            <div className="relative pb-16 sm:pb-24 lg:pb-20">
              <div className="group relative overflow-hidden bg-cream-2">
                <div className="aspect-[680/508] overflow-hidden">
                  <img
                    ref={mainRef}
                    src="/images/news-stage2.jpg"
                    alt="Обновлённая входная площадь парка: гранитные пилоны и пергола"
                    className="size-full object-cover will-change-transform"
                    loading="lazy"
                  />
                </div>
                <span className="absolute left-4 top-4 bg-ink/80 px-3 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-cream backdrop-blur">
                  I очередь · 2024
                </span>
              </div>

              <div className="absolute -bottom-1 left-0 w-[49%] border-[6px] border-white bg-ink shadow-[0_20px_50px_rgba(20,22,17,.18)] sm:-bottom-6">
                <img
                  src="/images/history-2.jpg"
                  alt="Терракотовая пергола с качелями"
                  className="aspect-[332/248] w-full object-cover"
                  loading="lazy"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-3 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-cream/85">
                  Пергола · качели
                </span>
              </div>

              <div className="absolute -bottom-2 right-0 w-[52%] border-[6px] border-white bg-ink shadow-[0_20px_50px_rgba(20,22,17,.18)] sm:bottom-2">
                <img
                  src="/images/history-3.jpg"
                  alt="Башни-жёлуди на новой танцплощадке"
                  className="aspect-[358/200] w-full object-cover"
                  loading="lazy"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-3 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-cream/85">
                  «Башни-жёлуди»
                </span>
              </div>

              <span className="absolute -bottom-9 right-2 hidden rotate-[-6deg] bg-park-red px-3 py-2 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-cream sm:block">
                II очередь · 2025
              </span>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow flex items-center gap-2 text-park-red">
                <span className="h-px w-8 bg-park-red" />
                05 — Архитектурное бюро «ВЕЩЬ!» · I и II очереди
              </p>
            </Reveal>
            <SplitText text="Обновлённый образ парка" className="mt-4 display max-w-[520px] text-[clamp(1.8rem,3vw,2.6rem)]" />
            <Reveal delay={80}>
              <div className="mt-6 max-w-[560px] space-y-4 text-[0.9375rem] leading-relaxed text-muted">
                <p>
                  Реконструкция развернула входную площадь со стороны ул. Карла Маркса лицом к историческому
                  Планетарию. Гранитные пилоны увенчали светящимися коронами с орнаментом «чешуя», вдоль аллей
                  выросла терракотовая пергола с качелями, а вместо забора появилась ажурная дубовая вязь.
                </p>
                <p>
                  Во II очереди в глубине парка открылись новая танцплощадка с перфорированными
                  «Башнями-жёлудями» и камерный «Тайный сад».
                </p>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 rounded-full border border-ink/30 px-5 py-3 text-[0.8125rem] transition-all duration-300 hover:border-ink hover:bg-ink hover:text-cream"
                >
                  История и 81 отчёт благоустройства
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
                <span className="font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-muted">6,2 га · 2 очереди</span>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
