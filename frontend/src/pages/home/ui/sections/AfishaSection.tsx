import { useState } from 'react';
import { Link } from 'react-router-dom';

import { events, news, type EventItem, type NewsItem } from '@/shared/content/site';
import { createIcsHref } from '@/shared/lib/ics';
import { ChipLink } from '@/shared/ui/chip-link';
import { Container } from '@/shared/ui/container';
import { ArrowUpRight, Calendar } from '@/shared/ui/icons';
import { Reveal } from '@/shared/ui/reveal';
import { SplitText } from '@/shared/ui/split-text';

type Tab = 'afisha' | 'news';

function FeaturedEvent({ event }: { event: EventItem }) {
  return (
    <article className="group relative flex h-full min-h-[420px] flex-col overflow-hidden bg-park-green text-cream lg:min-h-[390px]">
      <img
        src={event.image}
        alt=""
        className="absolute inset-y-0 right-0 h-full w-full object-cover opacity-45 transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105 sm:w-[58%] sm:opacity-100"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-park-green via-park-green/85 to-park-green/10 sm:via-park-green/70" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />

      <div className="relative z-10 flex h-full flex-col p-6 sm:p-7 lg:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="display-tight text-cream">
            <span className="block text-[3.4rem] leading-[0.85]">{event.dateDay}</span>
            <span className="mt-1 block text-[1.15rem] tracking-[0.16em]">{event.dateMonth}</span>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-park-red px-3 py-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-cream">
            {event.tag} · {event.age}
          </span>
        </div>

        <div className="mt-auto pt-10">
          <h3 className="max-w-[420px] text-[1.45rem] font-semibold leading-snug text-cream sm:text-[1.6rem]">
            <Link to="/events" className="link-underline">
              {event.title}
            </Link>
          </h3>
          <p className="mt-3 max-w-[400px] text-[0.8125rem] leading-relaxed text-cream/70">{event.excerpt}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-cream/65">
            <span>{event.time}</span>
            <span className="size-1 rounded-full bg-cream/40" />
            <span>{event.price}</span>
            <span className="size-1 rounded-full bg-cream/40" />
            <span>{event.place}</span>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <ChipLink href={createIcsHref({ title: event.title, description: event.excerpt, start: event.dateISO, location: event.place })} variant="cream" className="px-4 py-2 text-[0.75rem]">
              <Calendar className="size-3.5" />В календарь .ics
            </ChipLink>
            <Link to="/events" className="group/link flex items-center gap-2 text-[0.75rem] text-cream/80 transition-colors hover:text-cream">
              Все события
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

function FeaturedNews({ article }: { article: NewsItem }) {
  return (
    <article className="group relative flex h-full min-h-[420px] flex-col overflow-hidden bg-ink text-cream lg:min-h-[390px]">
      <img
        src={article.image}
        alt=""
        className="absolute inset-0 size-full object-cover opacity-55 transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
      <div className="relative z-10 flex h-full flex-col p-6 sm:p-7 lg:p-8">
        <span className="w-fit rounded-full bg-park-red px-3 py-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.14em]">
          {article.tag}
        </span>
        <div className="mt-auto pt-16">
          <span className="eyebrow text-cream/50">{article.dateLabel}</span>
          <h3 className="mt-2 max-w-[420px] text-[1.45rem] font-semibold leading-snug sm:text-[1.6rem]">
            <Link to={`/news/${article.slug}`} className="link-underline">
              {article.title}
            </Link>
          </h3>
          <p className="mt-3 max-w-[400px] text-[0.8125rem] leading-relaxed text-cream/70">{article.excerpt}</p>
          <Link
            to={`/news/${article.slug}`}
            className="mt-6 inline-flex items-center gap-2 border-b border-cream/30 pb-1 text-[0.75rem] text-cream/85 transition-colors hover:border-cream hover:text-cream"
          >
            Читать новость
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

function ListItem({ tab, event, article, index }: { tab: Tab; event?: EventItem; article?: NewsItem; index: number }) {
  const to = tab === 'news' ? `/news/${article?.slug}` : '/events';
  const title = tab === 'news' ? article?.title : event?.title;
  const excerpt = tab === 'news' ? article?.excerpt : event?.excerpt;
  const image = tab === 'news' ? article?.image : event?.image;
  const meta = tab === 'news' ? `${article?.dateLabel} · ${article?.tag}` : `${event?.dateDay} ${event?.dateMonth} · ${event?.tag}`;

  return (
    <Reveal delay={index * 90}>
      <Link
        to={to}
        className="group flex items-stretch gap-4 border-t border-ink/15 py-4 transition-colors first:border-t-0 first:pt-0 hover:bg-cream-2/60 sm:gap-5"
      >
        <div className="relative h-[92px] w-[110px] shrink-0 overflow-hidden bg-cream-2 sm:h-[96px] sm:w-[124px]">
          <img
            src={image}
            alt=""
            className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <div className="flex min-w-0 flex-col justify-between py-0.5">
          <div>
            <p className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-park-red">{meta}</p>
            <h3 className="mt-1.5 line-clamp-2 text-[1.0625rem] font-semibold leading-snug text-ink transition-colors group-hover:text-park-green">
              {title}
            </h3>
            <p className="mt-1.5 line-clamp-2 text-[0.75rem] leading-relaxed text-muted">{excerpt}</p>
          </div>
        </div>
        <ArrowUpRight className="ml-auto hidden size-4 shrink-0 self-center text-ink/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ink sm:block" />
      </Link>
    </Reveal>
  );
}

export function AfishaSection() {
  const [tab, setTab] = useState<Tab>('afisha');
  const featuredEvent = events[0];
  const featuredArticle = news[0];
  const listEvents = events.slice(1, 4);
  const listNews = news.slice(1, 4);

  return (
    <section className="section-pad bg-cream">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <p className="eyebrow mb-4 flex items-center gap-2 text-muted">
                <span className="size-1.5 rounded-full bg-park-red" />
                01 — Что происходит
              </p>
            </Reveal>
            <SplitText text="Афиша и новости" className="display text-[clamp(1.9rem,3.2vw,3rem)]" />
          </div>

          <Reveal delay={120} className="shrink-0">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setTab('afisha')}
                className={`rounded-full px-4 py-2.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] transition-colors ${
                  tab === 'afisha' ? 'bg-ink text-cream' : 'bg-cream-2 text-ink/70 hover:bg-ink/10'
                }`}
              >
                Афиша ({events.length})
              </button>
              <button
                type="button"
                onClick={() => setTab('news')}
                className={`rounded-full px-4 py-2.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] transition-colors ${
                  tab === 'news' ? 'bg-ink text-cream' : 'bg-cream-2 text-ink/70 hover:bg-ink/10'
                }`}
              >
                Новости ({news.length})
              </button>
              <Link
                to={tab === 'news' ? '/news' : '/events'}
                className="group ml-1 inline-flex items-center gap-2 rounded-full bg-park-red px-4 py-2.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-cream transition-colors hover:bg-[#b81a1c]"
              >
                {tab === 'news' ? 'Все новости' : 'Вся афиша'}
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_1fr] xl:gap-10">
          <Reveal variant="scale" threshold={0.1}>
            {tab === 'afisha' ? <FeaturedEvent event={featuredEvent} /> : <FeaturedNews article={featuredArticle} />}
          </Reveal>

          <div className="flex flex-col justify-between">
            <div>
              {tab === 'afisha'
                ? listEvents.map((event, index) => (
                    <ListItem key={event.id} tab="afisha" event={event} index={index} />
                  ))
                : listNews.map((article, index) => (
                    <ListItem key={article.id} tab="news" article={article} index={index} />
                  ))}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-ink/15 pt-4">
              <span className="eyebrow text-muted">Обновляется каждый день</span>
              <span className="flex items-center gap-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-park-green">
                <span className="size-1.5 animate-pulse rounded-full bg-park-green" />
                Live
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
