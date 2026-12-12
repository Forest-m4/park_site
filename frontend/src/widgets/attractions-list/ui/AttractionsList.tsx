import { Link } from 'react-router-dom';

import { attractions, type Attraction } from '@/shared/content/site';
import { usePlan } from '@/shared/lib/planner';
import { ArrowUpRight, Check, Plus, Ticket } from '@/shared/ui/icons';
import { Container } from '@/shared/ui/container';
import { Reveal } from '@/shared/ui/reveal';
import { SplitText } from '@/shared/ui/split-text';

const accentBar = {
  red: 'bg-park-red',
  green: 'bg-park-green',
  tan: 'bg-tan',
};

function PlanButton({ id }: { id: string }) {
  const { ids, toggle } = usePlan();
  const active = ids.includes(id);

  return (
    <button
      type="button"
      onClick={() => toggle(id)}
      aria-pressed={active}
      className={`group/plan inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.1em] transition-all duration-300 ${
        active
          ? 'border-park-green bg-park-green text-cream'
          : 'border-ink/20 text-ink/65 hover:border-ink hover:text-ink'
      }`}
    >
      {active ? <Check className="size-3" /> : <Plus className="size-3 transition-transform duration-300 group-hover/plan:rotate-90" />}
      {active ? 'В плане' : 'В план'}
    </button>
  );
}

function AttractionRow({ attraction, index }: { attraction: Attraction; index: number }) {
  return (
    <Reveal delay={index * 70}>
      <div className="group relative flex items-center gap-4 border-t border-ink/12 py-4 pl-3 transition-[background-color,padding] duration-500 hover:bg-cream hover:pl-4 first:border-t-0">
        <span className={`absolute left-0 top-1/2 h-8 w-[3px] -translate-y-1/2 ${accentBar[attraction.accent]} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
        <div className="relative size-[72px] shrink-0 overflow-hidden bg-cream-2">
          <img
            src={attraction.image}
            alt={attraction.name}
            className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2">
            <h3 className="truncate text-[0.9375rem] font-semibold text-ink">{attraction.name}</h3>
            <span className="hidden shrink-0 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-muted sm:inline">{attraction.category}</span>
          </div>
          <p className="mt-1 truncate font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-muted">
            {attraction.age} · {attraction.height}
          </p>
        </div>
        <div className="hidden shrink-0 text-right md:block">
          <p className="text-sm font-semibold">{attraction.price} ₽</p>
          <p className="font-mono text-[0.5rem] uppercase tracking-[0.08em] text-park-green">{attraction.priceDiscount} ₽ по карте</p>
        </div>
        <PlanButton id={attraction.id} />
      </div>
    </Reveal>
  );
}

export function AttractionsList() {
  const featured = attractions[4];
  const rows = attractions.slice(0, 4);

  return (
    <section className="section-pad bg-white">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <p className="eyebrow mb-4 flex items-center gap-2 text-muted">
                <span className="size-1.5 rounded-full bg-park-red" />
                03 — Покататься
              </p>
            </Reveal>
            <SplitText text="Аттракционы и планировщик" className="display max-w-[980px] text-[clamp(1.85rem,3.2vw,2.8rem)]" />
          </div>
          <Reveal delay={120}>
            <Link
              to="/attractions"
              className="group inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[0.8125rem] transition-colors hover:border-park-red hover:text-park-red"
            >
              Все 25 аттракционов
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-9 grid gap-8 lg:grid-cols-[0.9fr_1.35fr] xl:gap-12">
          <Reveal variant="left" threshold={0.12}>
            <article className="group relative">
              <div className="offset-green relative overflow-hidden bg-ink">
                <img
                  src={featured.image}
                  alt={featured.name}
                  className="aspect-[460/343] w-full object-cover opacity-90 transition-all duration-[1.2s] group-hover:scale-105 group-hover:opacity-100"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-cream px-3 py-1 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-ink">
                  Выбор редакции
                </span>
                <span className="absolute bottom-4 right-4 grid size-12 place-items-center rounded-full border border-cream/40 text-cream transition-all duration-500 group-hover:border-cream group-hover:bg-cream group-hover:text-ink">
                  <ArrowUpRight className="size-5" />
                </span>
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-[1.25rem] font-semibold leading-tight">
                    <Link to="/attractions" className="link-underline">
                      {featured.name}
                    </Link>
                  </h3>
                  <p className="mt-2 max-w-[300px] text-[0.8125rem] leading-relaxed text-muted">{featured.description}</p>
                  <div className="mt-3 flex items-center gap-2 font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-muted">
                    <Ticket className="size-3.5 text-park-green" />
                    {featured.price} ₽ / {featured.priceDiscount} ₽ · карта гостя
                  </div>
                </div>
                <PlanButton id={featured.id} />
              </div>
            </article>
          </Reveal>

          <div>
            <div className="hidden items-center justify-between border-b border-ink/15 pb-3 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-muted md:flex">
              <span>Аттракцион</span>
              <span>Билет / по карте</span>
            </div>
            {rows.map((attraction, index) => (
              <AttractionRow key={attraction.id} attraction={attraction} index={index} />
            ))}
            <Reveal delay={120}>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border border-dashed border-ink/20 px-4 py-3.5">
                <p className="text-[0.75rem] leading-snug text-muted">
                  Соберите свой маршрут: добавляйте аттракционы и следите за суммой.
                </p>
                <Link
                  to="/attractions#planner"
                  className="group flex items-center gap-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-park-green transition-colors hover:text-ink"
                >
                  Планировщик
                  <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
