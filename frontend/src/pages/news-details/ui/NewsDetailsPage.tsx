import { Link, useParams } from 'react-router-dom';

import { news } from '@/shared/content/site';
import { formatDate } from '@/shared/lib/date';
import { ChipLink } from '@/shared/ui/chip-link';
import { Container } from '@/shared/ui/container';
import { ArrowLeft, ArrowUpRight, Calendar } from '@/shared/ui/icons';
import { Reveal } from '@/shared/ui/reveal';

export function NewsDetailsPage() {
  const { slug } = useParams();
  const article = news.find((item) => item.slug === slug);

  if (!article) {
    return (
      <section className="grid min-h-[70vh] place-items-center bg-cream pt-24">
        <div className="text-center">
          <p className="eyebrow text-park-red">404</p>
          <h1 className="mt-3 display text-3xl">Новость не найдена</h1>
          <p className="mt-3 text-sm text-muted">Возможно, она переехала в архив.</p>
          <ChipLink to="/news" variant="ink" className="mt-6">
            <ArrowLeft className="size-4" /> Все новости
          </ChipLink>
        </div>
      </section>
    );
  }

  const related = news.filter((item) => item.id !== article.id).slice(0, 3);

  return (
    <>
      <article className="bg-cream pb-16 pt-[120px] lg:pt-[140px]">
        <Container>
          <Link to="/news" className="group inline-flex items-center gap-2 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-muted transition-colors hover:text-park-red">
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" />
            Назад к новостям
          </Link>

          <div className="mx-auto mt-8 max-w-[900px]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-park-red px-3 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-cream">
                {article.tag}
              </span>
              <span className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-muted">{formatDate(article.dateISO)}</span>
              <span className="size-1 rounded-full bg-ink/25" />
              <span className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-muted">3 мин чтения</span>
            </div>

            <h1 className="mt-5 text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.01em]">
              {article.title}
            </h1>
            <p className="mt-4 max-w-[700px] text-[1rem] leading-relaxed text-muted">{article.excerpt}</p>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-ink/15 py-3">
              <div className="flex items-center gap-2 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-muted">
                <Calendar className="size-3.5" />
                {formatDate(article.dateISO)}
              </div>
              <div className="flex items-center gap-4 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-muted">
                <span>Поделиться</span>
                <a className="border-b border-ink/25 pb-0.5 hover:text-park-red" href="https://vk.com" target="_blank" rel="noreferrer">
                  ВКонтакте
                </a>
                <a className="border-b border-ink/25 pb-0.5 hover:text-park-red" href="https://t.me" target="_blank" rel="noreferrer">
                  Telegram
                </a>
              </div>
            </div>
          </div>

          <Reveal variant="scale" className="mx-auto mt-8 max-w-[1100px]">
            <div className="relative aspect-[16/9] overflow-hidden bg-cream-2">
              <img src={article.image} alt={article.title} className="size-full object-cover" />
            </div>
          </Reveal>

          <div className="mx-auto mt-10 grid max-w-[900px] gap-10 md:grid-cols-[1fr_220px]">
            <div className="max-w-[640px]">
              {article.paragraphs.map((paragraph, index) => (
                <Reveal key={index} delay={index * 60}>
                  <p
                    className={`text-[0.9375rem] leading-[1.85] text-ink/85 ${
                      index === 0
                        ? 'first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.8] first-letter:text-park-red'
                        : 'mt-5'
                    }`}
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}

              <Reveal>
                <blockquote className="my-8 border-l-2 border-park-red pl-5">
                  <p className="text-[1.15rem] font-medium leading-relaxed">
                    «Парк — это не только аттракционы. Это место, где город встречается сам с собой».
                  </p>
                  <footer className="mt-3 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-muted">
                    Архитектурное бюро «ВЕЩЬ!»
                  </footer>
                </blockquote>
              </Reveal>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ChipLink to="/events" variant="ink" className="px-4 py-2.5 text-[0.75rem]">
                  Смотреть афишу
                  <ArrowUpRight className="size-3.5" />
                </ChipLink>
                <ChipLink to="/map" variant="outline-ink" className="px-4 py-2.5 text-[0.75rem]">
                  Карта парка
                </ChipLink>
              </div>
            </div>

            <aside className="h-fit border-t border-ink/15 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
              <p className="eyebrow text-muted">Контакты</p>
              <p className="mt-3 text-xs leading-relaxed text-ink/70">
                Пресс-служба парка
                <br />
                <a className="mt-1 block text-park-red" href="mailto:priemnaya_parka@mail.ru">
                  priemnaya_parka@mail.ru
                </a>
              </p>
              <p className="mt-5 border-t border-ink/10 pt-4 text-[0.6875rem] leading-relaxed text-muted">
                При использовании материалов ссылка на сайт парка обязательна.
              </p>
            </aside>
          </div>
        </Container>
      </article>

      <section className="bg-cream-2 py-14">
        <Container>
          <div className="flex items-end justify-between gap-4">
            <h2 className="display text-[clamp(1.4rem,2.4vw,2rem)]">Читать ещё</h2>
            <Link to="/news" className="group inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[0.75rem] hover:border-park-red hover:text-park-red">
              Все новости
              <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.id} delay={index * 70}>
                <Link to={`/news/${item.slug}`} className="group block">
                  <div className="aspect-[4/3] overflow-hidden bg-cream">
                    <img src={item.image} alt="" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  </div>
                  <p className="mt-3 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-park-red">{item.dateLabel}</p>
                  <h3 className="mt-1.5 text-[0.9375rem] font-semibold leading-snug group-hover:text-park-green">{item.title}</h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
