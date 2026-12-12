import { useState } from 'react';
import { Link } from 'react-router-dom';

import { ChipLink } from '@/shared/ui/chip-link';
import { Container } from '@/shared/ui/container';
import { ArrowUpRight, Close, Download, Search } from '@/shared/ui/icons';
import { PageHero } from '@/shared/ui/page-hero';
import { Reveal } from '@/shared/ui/reveal';

type Doc = {
  title: string;
  meta: string;
  category: string;
  size: string;
};

const documents: Doc[] = [
  { title: 'Устав МАУ «ЦПКиО им. В. Г. Белинского»', meta: 'Учредительный документ', category: 'Устав', size: 'PDF · 2,1 МБ' },
  { title: 'Свидетельство о государственной регистрации', meta: 'Официальная информация', category: 'Устав', size: 'PDF · 640 КБ' },
  { title: 'Приказ о режиме работы парка на 2026 год', meta: 'Приказы', category: 'Приказы', size: 'PDF · 380 КБ' },
  { title: 'Правила посещения парка и пользования аттракционами', meta: 'Правила', category: 'Правила', size: 'PDF · 1,4 МБ' },
  { title: 'Положение о льготах и скидках', meta: 'Льготы', category: 'Правила', size: 'PDF · 520 КБ' },
  { title: 'Отчёт о результатах деятельности за 2025 год', meta: 'Отчёты', category: 'Отчёты', size: 'PDF · 3,2 МБ' },
  { title: 'План финансово-хозяйственной деятельности', meta: 'Финансы', category: 'Отчёты', size: 'PDF · 1,8 МБ' },
  { title: 'Отчёт о благоустройстве: I и II очереди', meta: 'Благоустройство', category: 'Отчёты', size: 'PDF · 5,6 МБ' },
  { title: 'Политика обработки персональных данных', meta: 'ПДн', category: 'ПДн', size: 'PDF · 420 КБ' },
  { title: 'Согласие на обработку персональных данных', meta: 'ПДн', category: 'ПДн', size: 'PDF · 180 КБ' },
  { title: 'Положение о противодействии коррупции', meta: 'Антикоррупция', category: 'Антикоррупция', size: 'PDF · 760 КБ' },
  { title: 'СОУТ: сводная ведомость', meta: 'СОУТ', category: 'Антикоррупция', size: 'PDF · 1,1 МБ' },
  { title: 'Структура учреждения и штатное расписание', meta: 'Руководство', category: 'Устав', size: 'PDF · 890 КБ' },
];

const categories = ['Все', ...Array.from(new Set(documents.map((doc) => doc.category)))];

export function DocumentsPage() {
  const [category, setCategory] = useState('Все');
  const [query, setQuery] = useState('');
  const [requested, setRequested] = useState<string | null>(null);

  const filtered = documents.filter((doc) => {
    const matchesCategory = category === 'Все' || doc.category === category;
    const matchesQuery = !query.trim() || `${doc.title} ${doc.meta}`.toLowerCase().includes(query.trim().toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <>
      <PageHero
        eyebrow="Документы"
        title="Официальная информация"
        breadcrumb="Документы"
        tone="ink"
        image="/images/news-stage2.jpg"
        description="Устав, приказы, отчёты о благоустройстве, правила посещения и документы по обработке персональных данных. Электронные копии предоставляются по запросу."
        meta="МАУ «ЦПКиО им. В. Г. Белинского» · обновлено 10 декабря 2026"
      >
        <ChipLink to="/contacts" variant="cream" className="px-4 py-2.5 text-[0.75rem]">
          Запросить документ
          <ArrowUpRight className="size-3.5" />
        </ChipLink>
      </PageHero>

      <section className="bg-cream py-12 lg:py-16">
        <Container>
          <div className="flex flex-col justify-between gap-4 border-b border-ink/15 pb-4 sm:flex-row sm:items-center">
            <div className="hide-scrollbar flex gap-2 overflow-x-auto">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`shrink-0 rounded-full px-3.5 py-2 font-mono text-[0.5625rem] uppercase tracking-[0.12em] transition-colors ${
                    category === item ? 'bg-ink text-cream' : 'bg-cream-2 text-ink/65 hover:bg-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <label className="flex w-full max-w-[260px] items-center gap-2 border-b border-ink/20 pb-1.5">
              <Search className="size-3.5 text-muted" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Найти документ"
                className="w-full bg-transparent text-[0.8125rem] outline-none placeholder:text-muted/70"
                aria-label="Поиск документов"
              />
            </label>
          </div>

          <div className="mt-6 overflow-hidden border border-ink/12 bg-white">
            {filtered.map((doc, index) => (
              <Reveal key={doc.title} delay={index * 30} variant="fade">
                <div className="flex items-center gap-4 border-b border-ink/10 px-4 py-4 last:border-b-0 sm:px-5">
                  <span className="hidden font-mono text-[0.5625rem] text-muted sm:block">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="grid size-9 shrink-0 place-items-center border border-ink/15 text-park-red">
                    <Download className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.875rem] font-medium leading-snug">{doc.title}</p>
                    <p className="mt-0.5 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-muted">
                      {doc.meta} · {doc.size}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setRequested(doc.title)}
                    className="shrink-0 rounded-full border border-ink/20 px-3 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-ink/60 transition-colors hover:border-park-red hover:bg-park-red hover:text-cream"
                  >
                    Запросить
                  </button>
                </div>
              </Reveal>
            ))}
            {filtered.length === 0 && (
              <p className="px-5 py-10 text-center text-sm text-muted">Документы не найдены — измените запрос.</p>
            )}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="border border-ink/12 bg-cream-2 p-5">
              <p className="eyebrow text-muted">Как получить копию</p>
              <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink/75">
                Направьте запрос через интернет-приёмную или позвоните в администрацию. Официальные копии
                предоставляются в течение трёх рабочих дней.
              </p>
              <Link to="/contacts" className="mt-3 inline-flex items-center gap-1.5 text-[0.75rem] text-park-green hover:text-ink">
                Написать в приёмную <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
            <div className="border border-ink/12 p-5">
              <p className="eyebrow text-muted">Противодействие коррупции</p>
              <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink/75">
                Телефон доверия и порядок обращения по фактам коррупции — в разделе «Антикоррупция».
                Обращения рассматриваются конфиденциально.
              </p>
              <a href={`tel:+78412688688`} className="mt-3 inline-flex items-center gap-1.5 text-[0.75rem] text-park-green hover:text-ink">
                (8412) 688-688 <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        </Container>
      </section>

      {requested && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-ink/60 p-5 backdrop-blur-sm">
          <div className="w-[min(92vw,460px)] animate-pop bg-cream p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow text-park-red">Запрос документа</p>
                <h2 className="mt-2 text-lg font-semibold leading-snug">{requested}</h2>
              </div>
              <button
                type="button"
                onClick={() => setRequested(null)}
                className="grid size-8 shrink-0 place-items-center border border-ink/20 text-ink/50 hover:border-ink hover:text-ink"
                aria-label="Закрыть"
              >
                <Close className="size-4" />
              </button>
            </div>
            <p className="mt-4 text-[0.8125rem] leading-relaxed text-muted">
              Электронная копия будет направлена после запроса в интернет-приёмную. Укажите документ в теме
              обращения — мы ответим в течение трёх рабочих дней.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <ChipLink to="/contacts" variant="ink" className="px-4 py-2.5 text-[0.75rem]" onClick={() => setRequested(null)}>
                Перейти в приёмную <ArrowUpRight className="size-3.5" />
              </ChipLink>
              <button
                type="button"
                onClick={() => setRequested(null)}
                className="rounded-full border border-ink/25 px-4 py-2.5 text-[0.75rem] text-ink/65 hover:border-ink hover:text-ink"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
