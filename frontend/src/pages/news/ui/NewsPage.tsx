import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import { news, type NewsItem } from '@/shared/content/site';
import { monthGrid } from '@/shared/lib/date';
import { Container } from '@/shared/ui/container';
import { ArrowUpRight, Calendar, Close, Search } from '@/shared/ui/icons';
import { PageHero } from '@/shared/ui/page-hero';
import { Reveal } from '@/shared/ui/reveal';

const tags = ['Все', ...Array.from(new Set(news.map((item) => item.tag)))];

function NewsCard({ item, index }: { item: NewsItem; index: number }) {
  return (
    <Reveal delay={index * 70}>
      <article className="group h-full">
        <Link to={`/news/${item.slug}`} className="flex h-full flex-col">
          <div className="relative aspect-[4/3] overflow-hidden bg-cream-2">
            <img
              src={item.image}
              alt=""
              className="size-full object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
              loading="lazy"
            />
            <span className="absolute left-3 top-3 bg-cream/90 px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-ink backdrop-blur">
              {item.tag}
            </span>
            <span className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-full bg-ink/80 text-cream opacity-0 backdrop-blur transition-all duration-500 group-hover:opacity-100">
              <ArrowUpRight className="size-4" />
            </span>
          </div>
          <div className="flex flex-1 flex-col border-b border-ink/15 pb-5 pt-4">
            <p className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-park-red">{item.dateLabel}</p>
            <h3 className="mt-2 text-[1.0625rem] font-semibold leading-snug transition-colors group-hover:text-park-green">
              {item.title}
            </h3>
            <p className="mt-2 line-clamp-2 text-[0.8125rem] leading-relaxed text-muted">{item.excerpt}</p>
            <span className="mt-auto flex items-center gap-1.5 pt-4 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-ink/50 transition-colors group-hover:text-park-red">
              Читать <ArrowUpRight className="size-3" />
            </span>
          </div>
        </Link>
      </article>
    </Reveal>
  );
}

export function NewsPage() {
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState('Все');
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [sort, setSort] = useState<'new' | 'old'>('new');
  const calendar = useMemo(() => monthGrid(2026, 11), []);
  const newsDates = useMemo(() => new Set(news.map((item) => item.dateISO)), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = news.filter((item) => {
      const matchesTag = tag === 'Все' || item.tag === tag;
      const matchesQuery = !q || `${item.title} ${item.excerpt} ${item.tag}`.toLowerCase().includes(q);
      const matchesDate = !selectedDate || item.dateISO === selectedDate;
      return matchesTag && matchesQuery && matchesDate;
    });
    return [...list].sort((a, b) =>
      sort === 'new' ? b.dateISO.localeCompare(a.dateISO) : a.dateISO.localeCompare(b.dateISO),
    );
  }, [query, tag, selectedDate, sort]);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <>
      <PageHero
        eyebrow="Новости парка"
        title="Следите за новостями"
        breadcrumb="Новости"
        tone="ink"
        image="/images/news-poster.jpg"
        description="Узнавайте о событиях, изменениях и благоустройстве первыми. Каждую неделю — новая афиша, отчёты и истории из жизни парка."
        meta="Обновлено 10 декабря 2026"
      >
        <div className="flex max-w-[620px] items-center gap-3 border border-cream/25 bg-ink/30 px-4 py-3 backdrop-blur">
          <Search className="size-4 text-cream/50" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Поиск по новостям…"
            className="w-full bg-transparent text-sm text-cream outline-none placeholder:text-cream/40"
            aria-label="Поиск по новостям"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} aria-label="Очистить поиск" className="text-cream/50 hover:text-cream">
              <Close className="size-4" />
            </button>
          )}
        </div>
      </PageHero>

      <section className="bg-cream py-12 lg:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-4">
                <div className="flex flex-wrap gap-2">
                  {tags.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTag(item)}
                      className={`rounded-full px-3 py-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.12em] transition-colors ${
                        tag === item ? 'bg-ink text-cream' : 'bg-cream-2 text-ink/60 hover:bg-cream-2/60'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <label className="flex items-center gap-2 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-muted">
                  Сортировка
                  <select
                    value={sort}
                    onChange={(event) => setSort(event.target.value as 'new' | 'old')}
                    className="border-b border-ink/25 bg-transparent py-1 text-ink outline-none"
                  >
                    <option value="new">сначала новые</option>
                    <option value="old">сначала старые</option>
                  </select>
                </label>
              </div>

              {selectedDate && (
                <button
                  type="button"
                  onClick={() => setSelectedDate(null)}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-park-red px-3 py-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-cream"
                >
                  {new Date(`${selectedDate}T00:00:00`).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}
                  <Close className="size-3" />
                </button>
              )}

              {featured ? (
                <Reveal className="mt-6">
                  <article className="group grid overflow-hidden bg-white md:grid-cols-[1.1fr_1fr]">
                    <div className="relative aspect-[4/3] overflow-hidden bg-cream-2 md:aspect-auto md:h-full">
                      <img
                        src={featured.image}
                        alt=""
                        className="size-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                        loading="lazy"
                      />
                      <span className="absolute left-4 top-4 bg-park-red px-3 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-cream">
                        Главное
                      </span>
                    </div>
                    <div className="flex flex-col p-5 sm:p-7">
                      <p className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-park-red">
                        {featured.dateLabel} · {featured.tag}
                      </p>
                      <h2 className="mt-3 text-[1.4rem] font-semibold leading-tight sm:text-[1.6rem]">
                        <Link to={`/news/${featured.slug}`} className="link-underline">
                          {featured.title}
                        </Link>
                      </h2>
                      <p className="mt-3 text-[0.875rem] leading-relaxed text-muted">{featured.excerpt}</p>
                      <Link
                        to={`/news/${featured.slug}`}
                        className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[0.75rem] text-cream transition-colors hover:bg-park-red"
                      >
                        Читать подробнее
                        <ArrowUpRight className="size-3.5" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ) : (
                <p className="mt-8 text-sm text-muted">По фильтрам ничего не нашлось — попробуйте сбросить дату.</p>
              )}

              <div className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2">
                {rest.map((item, index) => (
                  <NewsCard key={item.id} item={item} index={index} />
                ))}
              </div>
            </div>

            <aside className="space-y-6">
              <div className="border border-ink/12 bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="eyebrow text-ink">Календарь</p>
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
                    const hasNews = newsDates.has(day);
                    const active = selectedDate === day;
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => setSelectedDate(active ? null : day)}
                        className={`relative grid aspect-square place-items-center font-mono text-[0.625rem] transition-colors ${
                          active
                            ? 'bg-ink text-cream'
                            : hasNews
                              ? 'bg-cream-2 text-ink hover:bg-park-red hover:text-cream'
                              : 'text-ink/45 hover:bg-cream-2'
                        }`}
                      >
                        {Number(day.slice(8))}
                        {hasNews && !active && <span className="absolute bottom-1 size-1 rounded-full bg-park-red" />}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-4 border-t border-ink/10 pt-3 text-[0.6875rem] leading-relaxed text-muted">
                  Точки отмечают дни с новостями. Нажмите на дату, чтобы отфильтровать ленту.
                </p>
              </div>

              <div className="bg-ink p-5 text-cream">
                <p className="eyebrow text-cream/50">Афиша парка</p>
                <p className="mt-2 text-lg font-semibold leading-snug">Зимний джаз уже 14 декабря</p>
                <p className="mt-2 text-[0.75rem] leading-relaxed text-cream/60">
                  Живой квартет, световые «жёлуди» и глинтвейн на новой танцплощадке.
                </p>
                <Link
                  to="/events"
                  className="mt-4 inline-flex items-center gap-2 border-b border-cream/30 pb-1 text-[0.75rem] transition-colors hover:border-cream"
                >
                  Смотреть афишу <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
