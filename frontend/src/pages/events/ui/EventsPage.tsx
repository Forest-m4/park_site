import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import { events, news } from '@/shared/content/site';
import { createIcsHref } from '@/shared/lib/ics';
import { monthGrid } from '@/shared/lib/date';
import { ChipLink } from '@/shared/ui/chip-link';
import { Container } from '@/shared/ui/container';
import { ArrowUpRight, Calendar, Clock, Download, MapPin, Search, Ticket } from '@/shared/ui/icons';
import { PageHero } from '@/shared/ui/page-hero';
import { Reveal } from '@/shared/ui/reveal';

const tags = ['Все', ...Array.from(new Set(events.map((event) => event.tag)))];
const monthNames = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

const eventNews: Record<string, string> = {
  'winter-jazz': 'zimniy-dzhaz-u-bashen',
  'new-year-yards': 'novogodnyaya-programma-v-parke',
  'vr-space': 'virtualnaya-realnost-otkrytie',
  'new-year-fair': 'novogodnyaya-programma-v-parke',
};

export function EventsPage() {
  const [tag, setTag] = useState('Все');
  const [query, setQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const calendar = useMemo(() => monthGrid(2026, 11), []);
  const eventDates = useMemo(
    () => new Map(events.map((event) => [event.dateISO.slice(0, 10), event])),
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((event) => {
      const matchesTag = tag === 'Все' || event.tag === tag;
      const matchesDate = !selectedDate || event.dateISO.slice(0, 10) === selectedDate;
      const matchesQuery = !q || `${event.title} ${event.place} ${event.excerpt}`.toLowerCase().includes(q);
      return matchesTag && matchesDate && matchesQuery;
    });
  }, [tag, query, selectedDate]);

  return (
    <>
      <PageHero
        eyebrow="Афиша парка"
        title="События декабря"
        breadcrumb="Афиша"
        tone="ink"
        image="/images/event-newyear.jpg"
        description="Зимняя программа парка Белинского: джаз у «Башен-жёлудей», ярмарки, театрализованные прогулки и световые инсталляции. Большинство событий — вход свободный."
        meta="14–28 декабря 2026 · Пенза, ул. Карла Маркса, 1"
      >
        <div className="flex flex-wrap items-center gap-3">
          <ChipLink to="/map" variant="outline-cream" className="px-4 py-2.5 text-[0.75rem]">
            <MapPin className="size-3.5" /> Как добраться
          </ChipLink>
          <span className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-cream/50">
            {events.length} события в афише
          </span>
        </div>
      </PageHero>

      <section className="bg-cream py-12 lg:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
            <div>
              <div className="flex flex-col gap-4 border-b border-ink/15 pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-2">
                  {tags.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTag(item)}
                      className={`rounded-full px-3.5 py-2 font-mono text-[0.5625rem] uppercase tracking-[0.12em] transition-colors ${
                        tag === item ? 'bg-ink text-cream' : 'bg-cream-2 text-ink/65 hover:bg-ink/10'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <label className="flex w-full max-w-[240px] items-center gap-2 border-b border-ink/20 pb-1.5">
                  <Search className="size-3.5 text-muted" />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Найти событие"
                    className="w-full bg-transparent text-[0.8125rem] outline-none placeholder:text-muted/70"
                    aria-label="Поиск событий"
                  />
                </label>
              </div>

              {selectedDate && (
                <button
                  type="button"
                  onClick={() => setSelectedDate(null)}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-park-red px-3 py-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-cream"
                >
                  {Number(selectedDate.slice(8))} {monthNames[Number(selectedDate.slice(5, 7)) - 1]} · сбросить
                </button>
              )}

              <div className="mt-6 space-y-4">
                {filtered.length === 0 && (
                  <p className="border border-dashed border-ink/20 px-5 py-10 text-center text-sm text-muted">
                    В этот день событий нет. Попробуйте выбрать другую дату или сбросить фильтр.
                  </p>
                )}

                {filtered.map((event, index) => (
                  <Reveal key={event.id} delay={index * 60}>
                    <article className="group relative grid overflow-hidden border border-ink/10 bg-white transition-shadow duration-500 hover:shadow-[0_18px_50px_rgba(20,22,17,.1)] sm:grid-cols-[150px_1fr]">
                      <div className="relative min-h-[150px] overflow-hidden bg-cream-2">
                        <img
                          src={event.image}
                          alt=""
                          className="absolute inset-0 size-full object-cover transition-transform duration-[1.1s] group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent sm:bg-gradient-to-r" />
                        <div className="absolute left-3 top-3 bg-cream px-2.5 py-1.5 text-center sm:hidden">
                          <span className="block font-display text-lg leading-none">{event.dateDay}</span>
                          <span className="block font-mono text-[0.5rem] uppercase tracking-[0.12em]">{event.dateMonth}</span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
                        <div className="hidden w-[64px] shrink-0 text-center sm:block">
                          <span className="block font-display text-[2.1rem] leading-none">{event.dateDay}</span>
                          <span className="mt-1 block font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-muted">
                            {event.dateMonth}
                          </span>
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-park-green px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-cream">
                              {event.tag}
                            </span>
                            <span className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-muted">{event.age}</span>
                          </div>
                          <h3 className="mt-2 text-[1.125rem] font-semibold leading-snug transition-colors group-hover:text-park-green">
                            {event.title}
                          </h3>
                          <p className="mt-1.5 line-clamp-2 text-[0.8125rem] leading-relaxed text-muted">{event.excerpt}</p>
                          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-ink/60">
                            <span className="inline-flex items-center gap-1.5">
                              <Clock className="size-3 text-park-red" /> {event.time}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin className="size-3 text-park-red" /> {event.place}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <Ticket className="size-3 text-park-red" /> {event.price}
                            </span>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-stretch">
                          <a
                            href={createIcsHref({ title: event.title, description: event.excerpt, start: event.dateISO, location: event.place })}
                            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-ink/20 px-3 py-2 font-mono text-[0.5rem] uppercase tracking-[0.1em] transition-colors hover:border-park-green hover:bg-park-green hover:text-cream"
                          >
                            <Download className="size-3" /> .ics
                          </a>
                          <Link
                            to={eventNews[event.id] ? `/news/${eventNews[event.id]}` : '/events'}
                            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-3 py-2 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-cream transition-colors hover:bg-park-red"
                          >
                            Подробнее <ArrowUpRight className="size-3" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>

            <aside className="space-y-6">
              <div className="border border-ink/12 bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="eyebrow">Календарь</p>
                  <Calendar className="size-4 text-park-red" />
                </div>
                <p className="mt-3 font-display text-lg">{calendar.title}</p>
                <div className="mt-4 grid grid-cols-7 gap-1 text-center">
                  {calendar.weekdays.map((day) => (
                    <span key={day} className="font-mono text-[0.5rem] uppercase tracking-[0.08em] text-muted">
                      {day}
                    </span>
                  ))}
                  {calendar.cells.map((day, index) => {
                    if (!day) return <span key={`empty-${index}`} />;
                    const hasEvent = eventDates.has(day);
                    const active = selectedDate === day;
                    return (
                      <button
                        key={day}
                        type="button"
                        disabled={!hasEvent}
                        onClick={() => setSelectedDate(active ? null : day)}
                        className={`relative grid aspect-square place-items-center font-mono text-[0.625rem] transition-colors ${
                          active
                            ? 'bg-ink text-cream'
                            : hasEvent
                              ? 'bg-cream-2 text-ink hover:bg-park-green hover:text-cream'
                              : 'cursor-default text-ink/30'
                        }`}
                      >
                        {Number(day.slice(8))}
                        {hasEvent && !active && <span className="absolute bottom-1 size-1 rounded-full bg-park-red" />}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-4 border-t border-ink/10 pt-3 text-[0.6875rem] leading-relaxed text-muted">
                  Дни с событиями отмечены точкой. Нажмите, чтобы отфильтровать афишу.
                </p>
              </div>

              <div className="relative overflow-hidden bg-park-green p-5 text-cream">
                <div className="absolute -right-6 -top-8 size-24 rounded-full border border-cream/20" />
                <p className="eyebrow text-cream/60">Главное событие</p>
                <p className="mt-2 font-display text-xl leading-tight">Зимний джаз у «Башен-жёлудей»</p>
                <p className="mt-2 text-[0.75rem] leading-relaxed text-cream/70">
                  14 декабря, 18:00 · Новая танцплощадка II очереди. Живой квартет и световая программа.
                </p>
                <a
                  href={createIcsHref({
                    title: events[0].title,
                    description: events[0].excerpt,
                    start: events[0].dateISO,
                    location: events[0].place,
                  })}
                  className="mt-4 inline-flex items-center gap-2 border-b border-cream/40 pb-1 text-[0.75rem] transition-colors hover:border-cream"
                >
                  Добавить в календарь <ArrowUpRight className="size-3.5" />
                </a>
              </div>

              <div className="border border-ink/12 p-5">
                <p className="eyebrow text-muted">Новости парка</p>
                <ul className="mt-3 space-y-3">
                  {news.slice(0, 3).map((item) => (
                    <li key={item.id}>
                      <Link to={`/news/${item.slug}`} className="group block">
                        <p className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-park-red">{item.dateLabel}</p>
                        <p className="mt-0.5 text-[0.8125rem] leading-snug transition-colors group-hover:text-park-green">
                          {item.title}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link to="/news" className="mt-4 inline-flex items-center gap-1.5 text-[0.6875rem] text-ink/70 hover:text-park-red">
                  Все новости <ArrowUpRight className="size-3" />
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
