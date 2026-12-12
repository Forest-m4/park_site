import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import { attractions, type Attraction } from '@/shared/content/site';
import { usePlan } from '@/shared/lib/planner';
import { ChipLink } from '@/shared/ui/chip-link';
import { Container } from '@/shared/ui/container';
import { ArrowUpRight, Check, Clock, MapPin, Plus, Ticket } from '@/shared/ui/icons';
import { PageHero } from '@/shared/ui/page-hero';
import { Reveal } from '@/shared/ui/reveal';

type Category = 'Все' | 'Семейный' | 'Детский';

const categories: Category[] = ['Все', 'Семейный', 'Детский'];

const accentBar = {
  red: 'bg-park-red',
  green: 'bg-park-green',
  tan: 'bg-tan',
};

function PlanToggle({ id, compact = false }: { id: string; compact?: boolean }) {
  const { ids, toggle } = usePlan();
  const active = ids.includes(id);

  return (
    <button
      type="button"
      onClick={() => toggle(id)}
      aria-pressed={active}
      className={`inline-flex items-center gap-1.5 rounded-full border transition-all duration-300 ${
        compact ? 'px-2.5 py-1.5 text-[0.5rem]' : 'px-3.5 py-2 text-[0.5625rem]'
      } font-mono uppercase tracking-[0.1em] ${
        active
          ? 'border-park-green bg-park-green text-cream'
          : 'border-ink/20 text-ink/60 hover:border-ink hover:text-ink'
      }`}
    >
      {active ? <Check className="size-3" /> : <Plus className="size-3" />}
      {active ? 'В плане' : 'В план'}
    </button>
  );
}

function AttractionCard({ attraction, index }: { attraction: Attraction; index: number }) {
  return (
    <Reveal delay={index * 60}>
      <article className="group relative flex h-full flex-col overflow-hidden border border-ink/10 bg-white">
        <div className="relative aspect-[4/3] overflow-hidden bg-cream-2">
          <img
            src={attraction.image}
            alt={attraction.name}
            className="size-full object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
            loading="lazy"
          />
          <span className={`absolute inset-x-0 top-0 h-1 ${accentBar[attraction.accent]}`} />
          <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-ink backdrop-blur">
            {attraction.category}
          </span>
          <span className="absolute bottom-3 right-3 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-cream backdrop-blur">
            {attraction.age}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-[1.0625rem] font-semibold leading-tight">{attraction.name}</h3>
            <PlanToggle id={attraction.id} compact />
          </div>
          <p className="mt-2 line-clamp-2 text-[0.8125rem] leading-relaxed text-muted">{attraction.description}</p>

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.5rem] uppercase tracking-[0.08em] text-ink/50">
            <span className="inline-flex items-center gap-1">
              <Ticket className="size-3 text-park-red" /> {attraction.price} ₽ / {attraction.priceDiscount} ₽
            </span>
            <span>{attraction.height}</span>
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-ink/10 pt-3">
            <Link to="/map" className="inline-flex items-center gap-1.5 text-[0.6875rem] text-ink/60 hover:text-park-red">
              <MapPin className="size-3" /> На карте
            </Link>
            <Link
              to="/guest-card"
              className="inline-flex items-center gap-1 text-[0.6875rem] text-park-green hover:text-ink"
            >
              −50% по карте <ArrowUpRight className="size-3" />
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function AttractionsPage() {
  const [category, setCategory] = useState<Category>('Все');
  const { ids, clear } = usePlan();

  const filtered = useMemo(
    () => (category === 'Все' ? attractions : attractions.filter((item) => item.category === category)),
    [category],
  );

  const planned = attractions.filter((item) => ids.includes(item.id));
  const total = planned.reduce((sum, item) => sum + item.price, 0);
  const totalCard = planned.reduce((sum, item) => sum + item.priceDiscount, 0);

  return (
    <>
      <PageHero
        eyebrow="Аттракционы и цены"
        title="25 аттракционов"
        breadcrumb="Аттракционы"
        tone="ink"
        image="/images/attraction-featured.jpg"
        description="Детские, семейные и сезонные аттракционы. Владельцам карты гостя — скидка до 50% на каждый билет. Соберите маршрут в планировщике и следите за суммой."
        meta="Ежедневно 10:00–19:00 · кассы закрываются в 18:30"
      >
        <div className="flex flex-wrap gap-3">
          <ChipLink href="#planner" variant="cream" className="px-4 py-2.5 text-[0.75rem]">
            <Ticket className="size-3.5" /> Открыть планировщик
          </ChipLink>
          <ChipLink to="/guest-card" variant="outline-cream" className="px-4 py-2.5 text-[0.75rem]">
            Карта гостя −50%
          </ChipLink>
        </div>
      </PageHero>

      <section className="bg-cream py-10 lg:py-14">
        <Container>
          <div className="grid grid-cols-2 gap-4 border-b border-ink/15 pb-8 sm:grid-cols-4">
            {[
              { value: '25', label: 'аттракционов' },
              { value: '10:00', label: 'открытие' },
              { value: '−50%', label: 'по карте гостя' },
              { value: '0+', label: 'семейный формат' },
            ].map((item) => (
              <div key={item.label}>
                <p className="display-tight text-[clamp(1.5rem,3vw,2.2rem)]">{item.value}</p>
                <p className="mt-1 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-muted">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`rounded-full px-4 py-2.5 font-mono text-[0.5625rem] uppercase tracking-[0.12em] transition-colors ${
                    category === item ? 'bg-ink text-cream' : 'bg-cream-2 text-ink/65 hover:bg-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-muted">
              <Clock className="size-3.5 text-park-red" /> Зимний режим до 19:00
            </span>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((attraction, index) => (
              <AttractionCard key={attraction.id} attraction={attraction} index={index} />
            ))}
          </div>
        </Container>
      </section>

      <section id="planner" className="scroll-mt-24 bg-ink py-14 text-cream lg:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] xl:gap-16">
            <div>
              <p className="eyebrow flex items-center gap-2 text-cream/50">
                <span className="size-1.5 rounded-full bg-park-green" /> Планировщик визита
              </p>
              <h2 className="mt-3 display text-[clamp(1.8rem,3vw,2.6rem)]">Соберите свой маршрут</h2>
              <p className="mt-4 max-w-[520px] text-[0.9375rem] leading-relaxed text-cream/65">
                Добавляйте аттракционы кнопкой «В план» — список сохранится в браузере. Планировщик покажет
                сумму билетов и сумму со скидкой по карте гостя.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  { step: '01', title: 'Выберите', text: 'Отметьте аттракционы, на которых хотите покататься.' },
                  { step: '02', title: 'Сравните', text: 'Посмотрите стоимость с картой и без неё.' },
                  { step: '03', title: 'Сохраните', text: 'Список останется в браузере до визита.' },
                ].map((item) => (
                  <div key={item.step} className="border border-cream/15 p-4">
                    <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-park-red">{item.step}</p>
                    <p className="mt-2 text-sm font-medium">{item.title}</p>
                    <p className="mt-1 text-[0.6875rem] leading-relaxed text-cream/50">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-cream/15 bg-ink-2 p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <p className="eyebrow text-cream/50">Ваш план</p>
                <span className="grid size-6 place-items-center rounded-full bg-park-red font-mono text-[0.5625rem]">
                  {planned.length}
                </span>
              </div>

              {planned.length === 0 ? (
                <div className="mt-5 flex min-h-[220px] flex-col items-center justify-center border border-dashed border-cream/20 text-center">
                  <Ticket className="size-6 text-cream/25" />
                  <p className="mt-3 max-w-[230px] text-[0.8125rem] leading-relaxed text-cream/45">
                    Пока пусто. Добавьте аттракционы из каталога выше.
                  </p>
                </div>
              ) : (
                <ul className="mt-5 divide-y divide-cream/10">
                  {planned.map((item) => (
                    <li key={item.id} className="flex items-center gap-3 py-3">
                      <img src={item.image} alt="" className="size-12 shrink-0 object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[0.8125rem] font-medium">{item.name}</p>
                        <p className="font-mono text-[0.5rem] uppercase tracking-[0.08em] text-cream/45">
                          {item.price} ₽ · {item.priceDiscount} ₽ по карте
                        </p>
                      </div>
                      <PlanToggle id={item.id} compact />
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-4 space-y-1.5 border-t border-cream/15 pt-4 font-mono text-[0.625rem] uppercase tracking-[0.1em]">
                <div className="flex items-center justify-between text-cream/55">
                  <span>Билеты</span>
                  <span>{total} ₽</span>
                </div>
                <div className="flex items-center justify-between text-park-green">
                  <span>По карте гостя</span>
                  <span>{totalCard} ₽</span>
                </div>
                <div className="flex items-center justify-between text-cream">
                  <span>Экономия</span>
                  <span>{total - totalCard} ₽</span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <ChipLink to="/guest-card" variant="cream" className="px-4 py-2.5 text-[0.6875rem]">
                  Оформить карту
                  <ArrowUpRight className="size-3.5" />
                </ChipLink>
                {planned.length > 0 && (
                  <button
                    type="button"
                    onClick={clear}
                    className="rounded-full border border-cream/25 px-4 py-2.5 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-cream/60 transition-colors hover:border-cream hover:text-cream"
                  >
                    Очистить
                  </button>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
