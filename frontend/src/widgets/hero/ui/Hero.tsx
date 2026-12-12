import { useEffect, useRef } from 'react';

import { ChipLink } from '@/shared/ui/chip-link';
import { Container } from '@/shared/ui/container';
import { ArrowRight, ArrowUpRight, MapPin } from '@/shared/ui/icons';
import { SplitText } from '@/shared/ui/split-text';

import { FerrisWheel } from './FerrisWheel';

const stats = [
  { value: '10:00–19:00', label: 'Аттракционы сегодня', note: 'Ежедневно' },
  { value: '25', label: 'Аттракционов', note: 'Детские, семейные, сезонные' },
  { value: '−50%', label: 'По карте гостя', note: 'Единая карта гостя' },
  { value: 'I–II', label: 'Очереди', note: 'Вход, пергола и «Башни-жёлуди»' },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const wheelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wheel = wheelRef.current;
    if (!wheel) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let target = 0;
    let current = 0;
    let frame = 0;

    // плавная интерполяция угла: колесо мягко «догоняет» прокрутку
    const render = () => {
      current += (target - current) * 0.05;

      if (Math.abs(target - current) < 0.03) {
        current = target;
        wheel.style.setProperty('--fw-angle', `${current.toFixed(2)}deg`);
        frame = 0;
        return;
      }

      wheel.style.setProperty('--fw-angle', `${current.toFixed(2)}deg`);
      frame = window.requestAnimationFrame(render);
    };

    const onScroll = () => {
      const heroHeight = sectionRef.current?.offsetHeight || 900;
      // треть оборота за время, пока hero уходит из вида — медленно и без суеты
      target = (window.scrollY / heroHeight) * 120;
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative">
      <div className="relative min-h-[760px] overflow-hidden bg-ink text-cream sm:min-h-[800px] lg:min-h-[820px]">
        {/* абстрактный «ночной парк»: градиенты, контуры, огни и зерно */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(125%_100%_at_78%_34%,#35553d_0%,#1f3427_34%,#141611_72%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(80%_65%_at_6%_100%,rgba(212,31,33,0.2),transparent_62%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(55%_48%_at_90%_82%,rgba(188,151,105,0.16),transparent_64%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(50%_45%_at_46%_0%,rgba(245,239,227,0.07),transparent_70%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_50%,transparent_45%,rgba(20,22,17,0.55)_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/55" />

          <svg
            className="absolute inset-0 size-full"
            viewBox="0 0 1440 820"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden
          >
            <g fill="none" stroke="#f5efe3">
              <circle cx="1210" cy="310" r="230" strokeOpacity=".055" />
              <circle cx="1210" cy="310" r="330" strokeOpacity=".04" />
              <circle cx="1210" cy="310" r="440" strokeOpacity=".03" />
              <path
                d="M-40 640 C 240 560 420 700 700 640 S 1120 520 1480 600"
                strokeOpacity=".07"
              />
              <path
                d="M-40 700 C 260 620 460 760 740 700 S 1140 590 1480 670"
                strokeOpacity=".05"
              />
              <path d="M120 820 C 260 620 340 460 520 300" strokeOpacity=".04" />
              <path d="M240 820 C 380 640 460 500 660 340" strokeOpacity=".035" />
            </g>
          </svg>

          <div className="absolute inset-0 bg-[radial-gradient(rgba(245,239,227,0.1)_1px,transparent_1px)] [background-size:20px_20px] opacity-40" />
          <div className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,rgba(245,239,227,0.045)_0_1px,transparent_1px_160px)]" />
          <div className="grain absolute inset-0" />

          <span className="absolute left-[18%] top-[22%] size-1.5 rounded-full bg-cream/50 blur-[1px]" />
          <span className="absolute left-[38%] top-[64%] size-1 rounded-full bg-park-green/70 blur-[1px]" />
          <span className="absolute left-[60%] top-[18%] size-1 rounded-full bg-cream/40 blur-[1px]" />
          <span className="absolute left-[8%] top-[70%] size-1 rounded-full bg-park-red/60 blur-[1px]" />

          {/* светлячки: медленно всплывают в темноте */}
          <span className="animate-float absolute left-[26%] top-[42%] size-1 rounded-full bg-cream/45 blur-[1.5px]" style={{ animationDuration: '11s', animationDelay: '-3s' }} />
          <span className="animate-float absolute left-[48%] top-[30%] size-1.5 rounded-full bg-park-green/50 blur-[2px]" style={{ animationDuration: '14s', animationDelay: '-7s' }} />
          <span className="animate-float absolute left-[67%] top-[58%] size-1 rounded-full bg-cream/35 blur-[1.5px]" style={{ animationDuration: '12.5s', animationDelay: '-1.5s' }} />
          <span className="animate-float absolute left-[33%] top-[78%] size-1 rounded-full bg-park-red/45 blur-[2px]" style={{ animationDuration: '16s', animationDelay: '-9s' }} />
        </div>

        {/* колесо обозрения — вращается от прокрутки страницы */}
        <div
          ref={wheelRef}
          aria-hidden
          className="fw-wheel pointer-events-none absolute right-[-150px] top-[64px] z-[2] w-[420px] text-cream opacity-20 sm:right-[-120px] sm:top-[44px] sm:w-[490px] sm:opacity-30 lg:right-[-20px] lg:top-[55px] lg:w-[min(460px,39vw)] lg:opacity-70 xl:opacity-100"
        >
          <FerrisWheel className="h-auto w-full drop-shadow-[0_0_26px_rgba(245,239,227,0.12)]" />
        </div>

        <span className="pointer-events-none absolute right-5 top-1/2 z-[3] hidden -translate-y-1/2 font-mono text-[0.5rem] uppercase tracking-[0.3em] text-cream/35 [writing-mode:vertical-rl] xl:block">
          Колесо обозрения · 30 м
        </span>

        <Container className="relative z-10 flex min-h-[760px] flex-col justify-end pb-14 pt-40 sm:min-h-[800px] lg:min-h-[820px] lg:pb-20 lg:pt-48">
          <div className="flex items-end justify-between gap-10">
            <div className="max-w-[860px]">
              <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="flex items-center gap-1.5 border border-cream/30 px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-cream/80">
                  <MapPin className="size-3 text-park-red" />
                  Пенза
                </span>
                <span className="eyebrow text-cream/65">Ул. Карла Маркса, 1</span>
                <span className="hidden h-1 w-1 rounded-full bg-cream/40 sm:block" />
                <span className="eyebrow text-cream/65">Основан в 1821 году</span>
              </div>

              <h1 className="display text-[clamp(2.2rem,7vw,4.9rem)] leading-[0.98]">
                <SplitText as="span" text="Парк" className="block" delay={120} stagger={70} />
                <SplitText as="span" text="Белинского" className="block text-cream" delay={220} stagger={55} />
              </h1>

              <p className="mt-7 max-w-[700px] text-[1.0625rem] leading-relaxed text-cream/80 sm:text-[1.1875rem]">
                Цифровое продолжение обновлённого парка: афиша событий, интерактивная карта, каталог
                аттракционов с планировщиком и история пространства.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <ChipLink to="/events" variant="red" className="px-6 py-3.5">
                  Афиша и новости
                  <ArrowRight className="size-4" />
                </ChipLink>
                <ChipLink to="/map" variant="outline-cream" className="px-6 py-3.5">
                  Интерактивная карта
                  <ArrowUpRight className="size-4" />
                </ChipLink>
                <ChipLink to="/attractions" variant="green" className="px-6 py-3.5">
                  Аттракционы
                  <ArrowUpRight className="size-4" />
                </ChipLink>
              </div>
            </div>

            <a
              href="/events"
              className="group relative hidden size-36 shrink-0 place-items-center rounded-full border border-cream/25 text-cream/80 transition-colors hover:border-cream/60 xl:grid"
              aria-label="Смотреть афишу"
            >
              <svg viewBox="0 0 120 120" className="animate-spin-slow absolute inset-0 size-full">
                <defs>
                  <path id="hero-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                </defs>
                <text className="fill-current font-mono text-[9px] uppercase tracking-[0.24em]">
                  <textPath href="#hero-circle">Смотреть афишу · Парк Белинского ·</textPath>
                </text>
              </svg>
              <span className="grid size-12 place-items-center rounded-full border border-cream/30 transition-all duration-500 group-hover:border-park-red group-hover:bg-park-red">
                <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" />
              </span>
            </a>
          </div>

          <div className="mt-12 flex items-center justify-between border-t border-cream/15 pt-4">
            <span className="eyebrow flex items-center gap-2 text-cream/50">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-park-green opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-park-green" />
              </span>
              Парк открыт · 10:00–19:00
            </span>
            <span className="hidden font-mono text-[0.625rem] uppercase tracking-[0.2em] text-cream/40 sm:block">
              53.1959° N · 45.0000° E
            </span>
            <a href="#stats" className="eyebrow flex items-center gap-2 text-cream/50 transition-colors hover:text-cream">
              Листайте
              <span className="h-px w-8 bg-current" />
            </a>
          </div>
        </Container>
      </div>

      <div id="stats" className="relative bg-ink-2 text-cream">
        <Container>
          <div className="grid grid-cols-2 divide-x divide-cream/10 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.value}
                className={`group py-7 md:py-8 ${index === 0 ? 'pr-4 md:pr-8' : 'px-4 md:px-8'} ${
                  index === 1 ? 'max-md:border-t max-md:border-cream/10 md:border-t-0' : ''
                } ${index === 3 ? 'max-md:border-t max-md:border-cream/10 md:border-t-0' : ''}`}
              >
                <p className="display-tight text-[1.55rem] tracking-tight text-cream transition-colors duration-500 group-hover:text-park-red sm:text-[1.75rem]">
                  {stat.value}
                </p>
                <p className="mt-2 text-[0.8125rem] font-medium text-cream/85">{stat.label}</p>
                <p className="mt-1 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-cream/40">{stat.note}</p>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
