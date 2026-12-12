import { useState, type FormEvent } from 'react';

import { parkContacts } from '@/shared/content/site';
import { ChipLink } from '@/shared/ui/chip-link';
import { Container } from '@/shared/ui/container';
import { ArrowUpRight, Check, Clock, Download, MapPin, Phone } from '@/shared/ui/icons';
import { PageHero } from '@/shared/ui/page-hero';
import { Reveal } from '@/shared/ui/reveal';
import { SectionHeading } from '@/shared/ui/section-heading';

const topics = ['Общий вопрос', 'Льготы и билеты', 'Документы', 'Мероприятия', 'Благоустройство', 'СМИ'];

export function ContactsPage() {
  const [topic, setTopic] = useState(topics[0]);
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Контакты"
        title="Интернет-приёмная"
        breadcrumb="Контакты"
        tone="ink"
        image="/images/event-newyear.jpg"
        description="Напишите нам — ответим в течение трёх рабочих дней. Для срочных вопросов звоните в администрацию парка."
        meta="Пенза · ул. Карла Маркса, 1 · (8412) 688-688"
      >
        <div className="flex flex-wrap gap-3">
          <ChipLink href={parkContacts.phoneHref} variant="cream" className="px-4 py-2.5 text-[0.75rem]">
            <Phone className="size-3.5" /> Позвонить
          </ChipLink>
          <ChipLink href="#form" variant="outline-cream" className="px-4 py-2.5 text-[0.75rem]">
            Написать обращение
          </ChipLink>
        </div>
      </PageHero>

      <section className="bg-cream py-12 lg:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <SectionHeading eyebrow="Как связаться" title="Мы рядом" />
              <div className="mt-6 space-y-3">
                {[
                  { icon: MapPin, label: 'Адрес', value: parkContacts.address, href: '/map' },
                  { icon: Phone, label: 'Телефон', value: parkContacts.phone, href: parkContacts.phoneHref },
                  { icon: Download, label: 'E-mail', value: parkContacts.email, href: `mailto:${parkContacts.email}` },
                  { icon: Clock, label: 'Администрация', value: 'Пн–Пт · 09:00–18:00 (обед 13:00–14:00)' },
                ].map((item) => {
                  const Icon = item.icon;
                  const content = (
                    <>
                      <span className="grid size-10 shrink-0 place-items-center border border-ink/15 text-park-red">
                        <Icon className="size-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[0.5rem] uppercase tracking-[0.14em] text-muted">{item.label}</span>
                        <span className="mt-0.5 block break-words text-[0.875rem]">{item.value}</span>
                      </span>
                      {item.href && <ArrowUpRight className="ml-auto size-4 shrink-0 text-ink/25" />}
                    </>
                  );

                  return item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      className="group flex items-center gap-3 border border-ink/12 bg-white p-4 transition-colors hover:border-park-red"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={item.label} className="flex items-center gap-3 border border-ink/12 bg-white p-4">
                      {content}
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 border border-ink/12 p-5">
                <p className="eyebrow text-muted">Официальные ресурсы</p>
                <ul className="mt-3 space-y-2 text-[0.8125rem]">
                  {[
                    { label: 'Госуслуги. Решаем вместе', href: 'https://gosuslugi.ru' },
                    { label: 'Минкульт России', href: 'https://culture.gov.ru' },
                    { label: 'ПРОКУЛЬТУРА.РФ', href: 'https://proculture.ru' },
                  ].map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-1.5 text-ink/70 hover:text-park-red"
                      >
                        {item.label}
                        <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Reveal variant="right" threshold={0.1}>
              <div id="form" className="scroll-mt-24 border border-ink/12 bg-white p-6 sm:p-8">
                {sent ? (
                  <div className="flex min-h-[420px] flex-col items-start justify-center">
                    <span className="grid size-12 place-items-center rounded-full bg-park-green text-cream">
                      <Check className="size-6" />
                    </span>
                    <h2 className="mt-5 display text-[clamp(1.5rem,2.4vw,2rem)]">Обращение отправлено</h2>
                    <p className="mt-3 max-w-[420px] text-[0.875rem] leading-relaxed text-muted">
                      Спасибо! Мы зарегистрировали обращение по теме «{topic}». Ответ придёт на указанную почту
                      в течение трёх рабочих дней.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setSent(false)}
                        className="rounded-full bg-ink px-4 py-2.5 text-[0.75rem] text-cream hover:bg-park-red"
                      >
                        Отправить ещё
                      </button>
                      <ChipLink to="/" variant="outline-ink" className="px-4 py-2.5 text-[0.75rem]">
                        На главную
                      </ChipLink>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={onSubmit}>
                    <p className="eyebrow text-park-red">Форма обращения</p>
                    <h2 className="mt-2 text-[1.35rem] font-semibold leading-tight">Напишите нам</h2>
                    <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted">
                      Поля со звёздочкой обязательны. Обращение рассматривается в порядке, установленном
                      законодательством РФ.
                    </p>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-muted">Имя *</span>
                        <input required className="field mt-1" placeholder="Как к вам обращаться" name="name" />
                      </label>
                      <label className="block">
                        <span className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-muted">E-mail *</span>
                        <input required type="email" className="field mt-1" placeholder="mail@example.ru" name="email" />
                      </label>
                    </div>

                    <label className="mt-4 block">
                      <span className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-muted">Тема</span>
                      <select
                        value={topic}
                        onChange={(event) => setTopic(event.target.value)}
                        className="field mt-1 cursor-pointer"
                        name="topic"
                      >
                        {topics.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="mt-4 block">
                      <span className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-muted">Сообщение *</span>
                      <textarea
                        required
                        rows={5}
                        className="field mt-1 resize-none"
                        placeholder="Опишите вопрос подробно"
                        name="message"
                      />
                    </label>

                    <label className="mt-4 flex items-start gap-2.5 text-[0.6875rem] leading-relaxed text-muted">
                      <input required type="checkbox" className="mt-0.5 size-3.5 accent-[#289305]" />
                      <span>
                        Согласен(на) на обработку персональных данных в соответствии с{' '}
                        <a href="/documents" className="text-ink underline underline-offset-2 hover:text-park-red">
                          политикой
                        </a>
                        .
                      </span>
                    </label>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-full bg-park-red px-5 py-3 text-[0.8125rem] text-cream transition-colors hover:bg-[#b81a1c]"
                      >
                        Отправить обращение
                        <ArrowUpRight className="size-4" />
                      </button>
                      <span className="font-mono text-[0.5rem] uppercase tracking-[0.1em] text-muted">
                        Ответ в течение 3 рабочих дней
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
