import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import { attractions, mapPoints, parkContacts } from '@/shared/content/site';
import { ChipLink } from '@/shared/ui/chip-link';
import { Container } from '@/shared/ui/container';
import { ArrowUpRight, Close, MapPin, Ticket, Clock, Phone } from '@/shared/ui/icons';
import { PageHero } from '@/shared/ui/page-hero';
import { Reveal } from '@/shared/ui/reveal';

type Filter = 'all' | 'attraction' | 'entrance' | 'wc';

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Все объекты' },
  { id: 'attraction', label: 'Аттракционы' },
  { id: 'entrance', label: 'Входы' },
  { id: 'wc', label: 'Туалеты' },
];

const kindLabel = {
  attraction: 'Аттракцион',
  entrance: 'Вход',
  wc: 'Туалет',
} as const;

export function MapPage() {
  const [filter, setFilter] = useState<Filter>('all');
  const [selected, setSelected] = useState<string | null>('wedding-carousel');

  const visible = useMemo(
    () => (filter === 'all' ? mapPoints : mapPoints.filter((point) => point.kind === filter)),
    [filter],
  );

  const selectedPoint = mapPoints.find((point) => point.id === selected) ?? null;
  const selectedAttraction = attractions.find((item) => item.id === selected) ?? null;

  return (
    <>
      <PageHero
        eyebrow="Интерактивная карта"
        title="Карта парка"
        breadcrumb="Карта"
        tone="ink"
        image="/images/park-map.jpg"
        description="Аллеи, пергола, «Башни-жёлуди» и все аттракционы на одной схеме. Выберите точку, чтобы увидеть цену, возрастные ограничения и маршрут."
        meta="6,2 га · 2 очереди реконструкции · вход свободный"
      >
        <div className="flex flex-wrap items-center gap-3">
          <ChipLink href={parkContacts.phoneHref} variant="outline-cream" className="px-4 py-2.5 text-[0.75rem]">
            <Phone className="size-3.5" /> {parkContacts.phone}
          </ChipLink>
          <span className="inline-flex items-center gap-2 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-cream/50">
            <span className="size-1.5 animate-pulse rounded-full bg-park-green" /> Парк открыт · {parkContacts.hours}
          </span>
        </div>
      </PageHero>

      <section className="bg-cream py-10 lg:py-14">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {filters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`rounded-full px-4 py-2.5 font-mono text-[0.5625rem] uppercase tracking-[0.12em] transition-colors ${
                    filter === item.id ? 'bg-ink text-cream' : 'bg-cream-2 text-ink/65 hover:bg-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-muted">
              {visible.length} объектов на карте
            </p>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
            <Reveal variant="scale" threshold={0.05}>
              <div className="grain relative overflow-hidden border border-ink/10 bg-sage">
                <img
                  src="/images/park-map.jpg"
                  alt="Схема парка Белинского"
                  className="relative block aspect-[1344/620] w-full object-cover"
                />

                {visible.map((point) => {
                  const attraction = attractions.find((item) => item.id === point.id);
                  const active = selected === point.id;

                  if (point.kind !== 'attraction') {
                    return (
                      <button
                        key={point.id}
                        type="button"
                        onClick={() => setSelected(point.id)}
                        className={`absolute z-10 grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-cream text-cream shadow-md transition-transform hover:scale-110 sm:size-10 ${
                          point.kind === 'wc' ? 'bg-ink' : 'bg-park-green'
                        } ${active ? 'ring-2 ring-park-red ring-offset-2' : ''}`}
                        style={{ left: `${point.x}%`, top: `${point.y}%` }}
                        aria-label={`${kindLabel[point.kind]}: ${point.title}`}
                      >
                        {point.kind === 'wc' ? (
                          <span className="font-mono text-[0.5rem] font-semibold">WC</span>
                        ) : (
                          <MapPin className="size-4" />
                        )}
                      </button>
                    );
                  }

                  return (
                    <button
                      key={point.id}
                      type="button"
                      onClick={() => setSelected(point.id)}
                      className={`group absolute z-10 w-[clamp(68px,9vw,132px)] -translate-x-1/2 -translate-y-1/2 text-left transition-transform hover:z-30 hover:-translate-y-[52%] ${
                        active ? 'z-30' : ''
                      }`}
                      style={{ left: `${point.x}%`, top: `${point.y}%` }}
                      aria-label={point.title}
                    >
                      <span className="absolute -inset-[3px] translate-x-[4px] translate-y-[4px] bg-park-red transition-transform group-hover:translate-x-[6px] group-hover:translate-y-[6px]" />
                      <span className={`relative block overflow-hidden border-2 bg-white ${active ? 'border-park-red' : 'border-white'}`}>
                        <img
                          src={attraction?.image}
                          alt=""
                          className={`aspect-[160/150] w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                            active ? '' : 'grayscale-[12%]'
                          }`}
                          loading="lazy"
                        />
                        <span className="absolute left-1 top-1 grid size-4 place-items-center rounded-full bg-ink/80 text-cream">
                          <Ticket className="size-2.5" />
                        </span>
                      </span>
                      <span className="mt-1 flex items-center justify-between gap-2 bg-cream/95 px-1.5 py-1 backdrop-blur">
                        <span className="min-w-0">
                          <span className="block truncate text-[0.5625rem] font-semibold leading-tight sm:text-[0.625rem]">
                            {point.title}
                          </span>
                          <span className="block truncate font-mono text-[0.4375rem] uppercase tracking-[0.06em] text-muted sm:text-[0.5rem]">
                            {point.note}
                          </span>
                        </span>
                      </span>
                    </button>
                  );
                })}

                <div className="absolute bottom-3 left-3 z-20 flex flex-wrap gap-2">
                  <span className="flex items-center gap-1.5 bg-cream/90 px-2 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.08em] backdrop-blur">
                    <span className="size-2 rounded-full bg-park-red" /> аттракцион
                  </span>
                  <span className="flex items-center gap-1.5 bg-cream/90 px-2 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.08em] backdrop-blur">
                    <span className="size-2 rounded-full bg-park-green" /> вход
                  </span>
                  <span className="flex items-center gap-1.5 bg-cream/90 px-2 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.08em] backdrop-blur">
                    <span className="size-2 rounded-full bg-ink" /> WC
                  </span>
                </div>
              </div>
            </Reveal>

            <div className="flex flex-col gap-4">
              <div className="border border-ink/12 bg-white p-5">
                {selectedPoint ? (
                  <>
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-park-red">
                        {kindLabel[selectedPoint.kind]}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelected(null)}
                        className="grid size-7 place-items-center text-ink/40 hover:text-park-red"
                        aria-label="Закрыть карточку"
                      >
                        <Close className="size-3.5" />
                      </button>
                    </div>

                    {selectedAttraction ? (
                      <>
                        <img
                          src={selectedAttraction.image}
                          alt={selectedAttraction.name}
                          className="mt-3 aspect-[16/10] w-full object-cover"
                        />
                        <h2 className="mt-3 text-[1.125rem] font-semibold leading-tight">{selectedAttraction.name}</h2>
                        <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted">{selectedAttraction.description}</p>
                        <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-ink/10 pt-3 font-mono text-[0.5625rem] uppercase tracking-[0.08em]">
                          <div>
                            <dt className="text-muted">Возраст</dt>
                            <dd className="mt-0.5 text-ink">{selectedAttraction.age}</dd>
                          </div>
                          <div>
                            <dt className="text-muted">Рост</dt>
                            <dd className="mt-0.5 text-ink">{selectedAttraction.height}</dd>
                          </div>
                          <div>
                            <dt className="text-muted">Билет</dt>
                            <dd className="mt-0.5 text-ink">{selectedAttraction.price} ₽</dd>
                          </div>
                          <div>
                            <dt className="text-muted">По карте</dt>
                            <dd className="mt-0.5 text-park-green">{selectedAttraction.priceDiscount} ₽</dd>
                          </div>
                        </dl>
                        <Link
                          to="/attractions"
                          className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[0.6875rem] text-cream transition-colors hover:bg-park-red"
                        >
                          В планировщик <ArrowUpRight className="size-3.5" />
                        </Link>
                      </>
                    ) : (
                      <>
                        <h2 className="mt-2 text-[1.125rem] font-semibold">{selectedPoint.title}</h2>
                        <p className="mt-1.5 text-[0.8125rem] text-muted">{selectedPoint.note}</p>
                        <p className="mt-4 border-t border-ink/10 pt-3 text-[0.75rem] leading-relaxed text-muted">
                          Ориентир: главный вход со стороны ул. Карла Маркса. От входа до точки — около 6 минут
                          спокойным шагом.
                        </p>
                      </>
                    )}
                  </>
                ) : (
                  <div className="flex min-h-[220px] flex-col items-center justify-center text-center">
                    <MapPin className="size-7 text-ink/25" />
                    <p className="mt-3 max-w-[200px] text-[0.8125rem] leading-relaxed text-muted">
                      Выберите точку на карте или объект из списка.
                    </p>
                  </div>
                )}
              </div>

              <div className="border border-ink/12 p-5">
                <p className="eyebrow text-muted">Список объектов</p>
                <ul className="mt-3 max-h-[320px] space-y-0.5 overflow-y-auto pr-1">
                  {mapPoints.map((point, index) => (
                    <li key={point.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelected(point.id);
                          setFilter('all');
                        }}
                        className={`group flex w-full items-center justify-between gap-3 border-b border-ink/10 py-2 text-left transition-colors ${
                          selected === point.id ? 'text-park-red' : 'hover:text-park-green'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="font-mono text-[0.5rem] text-muted">{String(index + 1).padStart(2, '0')}</span>
                          <span className="text-[0.8125rem] leading-tight">{point.title}</span>
                        </span>
                        <span className="font-mono text-[0.5rem] uppercase tracking-[0.08em] text-muted">
                          {point.note}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-3 bg-ink p-4 text-cream">
                <Clock className="size-5 shrink-0 text-park-red" />
                <p className="text-[0.75rem] leading-relaxed text-cream/75">
                  Парк работает ежедневно <span className="text-cream">10:00–19:00</span>. Вход свободный.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
