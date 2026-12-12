import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import { attractions, mapPoints } from '@/shared/content/site';
import { ChipLink } from '@/shared/ui/chip-link';
import { Container } from '@/shared/ui/container';
import { ArrowUpRight, Close, MapPin, Ticket } from '@/shared/ui/icons';
import { Reveal } from '@/shared/ui/reveal';
import { SplitText } from '@/shared/ui/split-text';

type Filter = 'all' | 'attraction' | 'entrance' | 'wc' | 'list';

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Все объекты' },
  { id: 'attraction', label: 'Аттракционы' },
  { id: 'entrance', label: 'Входы и туалеты' },
  { id: 'list', label: 'Текстовый список' },
];

export function ParkMap() {
  const [filter, setFilter] = useState<Filter>('all');
  const [selected, setSelected] = useState<string | null>(null);

  const visiblePoints = useMemo(() => {
    if (filter === 'list') return mapPoints;
    if (filter === 'all') return mapPoints;
    if (filter === 'entrance') return mapPoints.filter((point) => point.kind === 'entrance' || point.kind === 'wc');
    return mapPoints.filter((point) => point.kind === filter);
  }, [filter]);

  const selectedPoint = mapPoints.find((point) => point.id === selected) ?? null;
  const selectedAttraction = attractions.find((item) => item.id === selected) ?? null;

  return (
    <section className="section-pad bg-cream-2">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <p className="eyebrow mb-4 flex items-center gap-2 text-muted">
                <span className="size-1.5 rounded-full bg-park-red" />
                02 — Ориентирование
              </p>
            </Reveal>
            <SplitText text="Карта парка и аттракционов" className="display max-w-[900px] text-[clamp(1.8rem,3.2vw,2.8rem)]" />
          </div>

          <Reveal delay={120} className="shrink-0">
            <div className="flex flex-wrap gap-2">
              {filters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setFilter(item.id);
                    setSelected(null);
                  }}
                  className={`rounded-full px-3.5 py-2 font-mono text-[0.5625rem] uppercase tracking-[0.12em] transition-colors ${
                    filter === item.id
                      ? item.id === 'list'
                        ? 'bg-park-red text-cream'
                        : 'bg-ink text-cream'
                      : 'bg-white/70 text-ink/65 hover:bg-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={80} variant="scale" threshold={0.08} className="mt-8">
          <div className="grain relative overflow-hidden bg-sage">
            <div className="dot-grid absolute inset-0 opacity-30" />
            <img
              src="/images/park-map.jpg"
              alt="Схема парка Белинского с аллеями, перголой и башнями"
              className="relative aspect-[1344/620] w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/15 via-transparent to-transparent" />

            {filter !== 'list' &&
              visiblePoints.map((point, index) => {
                const attraction = attractions.find((item) => item.id === point.id);
                const isSelected = selected === point.id;

                if (point.kind !== 'attraction') {
                  return (
                    <button
                      key={point.id}
                      type="button"
                      onClick={() => setSelected(isSelected ? null : point.id)}
                      className={`group absolute z-10 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-cream shadow-[0_6px_18px_rgba(20,22,17,.25)] transition-all duration-300 hover:scale-110 sm:size-10 ${
                        point.kind === 'wc' ? 'bg-ink text-cream' : 'bg-park-green text-cream'
                      } ${isSelected ? 'ring-2 ring-park-red ring-offset-2 ring-offset-sage' : ''}`}
                      style={{ left: `${point.x}%`, top: `${point.y}%` }}
                      aria-label={point.title}
                    >
                      {point.kind === 'wc' ? <span className="font-mono text-[0.5625rem] font-semibold">WC</span> : <MapPin className="size-4" />}
                    </button>
                  );
                }

                return (
                  <button
                    key={point.id}
                    type="button"
                    onClick={() => setSelected(isSelected ? null : point.id)}
                    className={`group absolute z-10 w-[clamp(74px,11vw,150px)] -translate-x-1/2 -translate-y-1/2 text-left transition-[z-index] duration-300 ${
                      isSelected ? 'z-30' : 'z-10'
                    }`}
                    style={{
                      left: `${point.x}%`,
                      top: `${point.y}%`,
                      animation: `float-y ${5.5 + index * 0.6}s ease-in-out ${index * 0.35}s infinite`,
                    }}
                  >
                    <span className="absolute -inset-[3px] translate-x-[4px] translate-y-[4px] bg-park-red transition-transform duration-300 group-hover:translate-x-[7px] group-hover:translate-y-[7px]" />
                    <span className="relative block overflow-hidden border border-white/60 bg-white">
                      <img
                        src={attraction?.image}
                        alt={point.title}
                        className={`aspect-[160/153] w-full object-cover transition-all duration-500 ${
                          isSelected ? 'scale-105' : 'grayscale-[15%] group-hover:scale-105 group-hover:grayscale-0'
                        }`}
                        loading="lazy"
                      />
                      <span className="absolute left-1.5 top-1.5 grid size-5 place-items-center rounded-full bg-ink/80 text-cream">
                        <Ticket className="size-3" />
                      </span>
                    </span>
                    <span className="mt-1.5 flex items-start justify-between gap-2 rounded-sm bg-cream/95 px-2 py-1.5 shadow-sm backdrop-blur">
                      <span className="min-w-0">
                        <span className="block truncate text-[0.625rem] font-semibold leading-tight text-ink sm:text-[0.6875rem]">
                          {point.title}
                        </span>
                        <span className="mt-0.5 block font-mono text-[0.5rem] uppercase tracking-[0.08em] text-muted">
                          {point.note}
                        </span>
                      </span>
                    </span>
                  </button>
                );
              })}

            <div className="absolute bottom-3 left-3 z-20 flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1.5 bg-cream/90 px-2.5 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-ink backdrop-blur">
                <span className="size-2 rounded-full bg-park-red" /> аттракцион
              </span>
              <span className="flex items-center gap-1.5 bg-cream/90 px-2.5 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-ink backdrop-blur">
                <span className="size-2 rounded-full bg-park-green" /> вход
              </span>
              <span className="hidden items-center gap-1.5 bg-cream/90 px-2.5 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-ink backdrop-blur sm:flex">
                <span className="size-2 rounded-full bg-ink" /> WC
              </span>
            </div>

            <span className="absolute right-3 top-3 z-20 hidden items-center gap-2 bg-ink px-3 py-2 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-cream sm:flex">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-park-green" />
                <span className="relative inline-flex size-1.5 rounded-full bg-park-green" />
              </span>
              Схема парка · 2026
            </span>

            {selectedPoint && (
              <div className="absolute bottom-3 right-3 z-40 w-[min(92%,340px)] animate-pop border border-ink/10 bg-cream p-3 shadow-[0_24px_60px_rgba(20,22,17,.28)]">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="absolute right-2 top-2 grid size-7 place-items-center text-ink/50 transition-colors hover:text-park-red"
                  aria-label="Закрыть карточку"
                >
                  <Close className="size-3.5" />
                </button>
                {selectedAttraction ? (
                  <div className="flex gap-3">
                    <img src={selectedAttraction.image} alt="" className="size-20 shrink-0 object-cover" />
                    <div className="min-w-0 pr-6">
                      <p className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-park-red">{selectedAttraction.category}</p>
                      <h3 className="mt-1 text-sm font-semibold leading-snug">{selectedAttraction.name}</h3>
                      <p className="mt-1 font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-muted">
                        {selectedAttraction.price} ₽ / {selectedAttraction.priceDiscount} ₽
                      </p>
                      <Link
                        to="/attractions"
                        className="mt-1 inline-flex items-center gap-1 border-b border-ink/30 pb-0.5 text-[0.6875rem] text-ink/80 hover:border-park-red hover:text-park-red"
                      >
                        Подробнее <ArrowUpRight className="size-3" />
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="pr-6">
                    <p className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-park-green">Объект парка</p>
                    <h3 className="mt-1 text-sm font-semibold">{selectedPoint.title}</h3>
                    <p className="mt-1 text-[0.6875rem] text-muted">{selectedPoint.note}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </Reveal>

        {filter === 'list' && (
          <div className="mt-6 grid gap-x-8 border-t border-ink/15 sm:grid-cols-2">
            {mapPoints.map((point, index) => (
              <Reveal key={point.id} delay={index * 40}>
                <button
                  type="button"
                  onClick={() => {
                    setSelected(point.id);
                    setFilter('all');
                  }}
                  className="group flex w-full items-center justify-between gap-4 border-b border-ink/15 py-3 text-left"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[0.5625rem] text-muted">{String(index + 1).padStart(2, '0')}</span>
                    <span className="text-sm font-medium">{point.title}</span>
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-muted">{point.note}</span>
                    <ArrowUpRight className="size-3.5 text-ink/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-park-red" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-[560px] text-xs leading-relaxed text-muted">
            Нажмите на точку, чтобы открыть карточку объекта. Маршрут от главного входа до «Башен-жёлудей» —
            около 12 минут спокойным шагом.
          </p>
          <ChipLink to="/map" variant="outline-ink" className="px-4 py-2 text-[0.75rem]">
            Открыть карту
            <ArrowUpRight className="size-3.5" />
          </ChipLink>
        </div>
      </Container>
    </section>
  );
}
