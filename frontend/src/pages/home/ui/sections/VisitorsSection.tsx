import { Link } from 'react-router-dom';

import { parkContacts, visitorLinks } from '@/shared/content/site';
import { ChipLink } from '@/shared/ui/chip-link';
import { Container } from '@/shared/ui/container';
import { ArrowUpRight, Download } from '@/shared/ui/icons';
import { Reveal } from '@/shared/ui/reveal';
import { SplitText } from '@/shared/ui/split-text';

export function VisitorsSection() {
  return (
    <section id="visitors" className="section-pad bg-cream-2">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_0.75fr] xl:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow mb-4 flex items-center gap-2 text-muted">
                <span className="size-1.5 rounded-full bg-park-red" />
                07 — Перед визитом
              </p>
            </Reveal>
            <SplitText text="Посетителям и документы" className="display max-w-[620px] text-[clamp(1.8rem,2.8vw,2.35rem)]" />

            <div className="mt-7 border-t border-ink/15">
              {visitorLinks.map((link, index) => (
                <Reveal key={link.label} delay={index * 70}>
                  <Link
                    to={link.to}
                    className="group flex items-start gap-5 border-b border-ink/15 py-4 transition-colors hover:text-park-red"
                  >
                    <span className="mt-0.5 font-mono text-[0.5625rem] text-muted">{String(index + 1).padStart(2, '0')}</span>
                    <span className="flex-1 text-[0.9375rem] leading-snug">{link.label}</span>
                    <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-ink/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-park-red" />
                  </Link>
                </Reveal>
              ))}
            </div>

            <Reveal delay={100}>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Link
                  to="/documents"
                  className="group inline-flex items-center gap-2 rounded-full border border-ink/30 px-4 py-2.5 text-[0.75rem] transition-colors hover:border-ink hover:bg-ink hover:text-cream"
                >
                  <Download className="size-3.5" />
                  Официальные документы 2025–2026
                </Link>
                <span className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-muted">Устав · приказы · СОУТ · отчёты</span>
              </div>
            </Reveal>
          </div>

          <Reveal variant="right" threshold={0.15}>
            <div className="relative overflow-hidden bg-park-red p-6 text-cream sm:p-8">
              <div className="absolute -right-8 -top-10 size-32 rounded-full border border-cream/15" />
              <div className="absolute -right-2 -top-4 size-20 rounded-full border border-cream/10" />

              <p className="eyebrow text-cream/60">Интернет-приёмная и контакты</p>
              <h3 className="mt-3 text-[1.35rem] font-semibold leading-tight">
                Напишите нам — ответим в течение трёх рабочих дней
              </h3>

              <div className="mt-6 space-y-3 border-t border-cream/20 pt-5 text-[0.8125rem]">
                <p className="text-cream/85">{parkContacts.address}</p>
                <a className="block underline-offset-4 transition-colors hover:underline" href={parkContacts.phoneHref}>
                  Телефон: {parkContacts.phone}
                </a>
                <a className="block break-all underline-offset-4 transition-colors hover:underline" href={`mailto:${parkContacts.email}`}>
                  {parkContacts.email}
                </a>
                <p className="text-cream/65">Форма обращения + портал «Госуслуги. Решаем вместе»</p>
              </div>

              <div className="mt-6">
                <ChipLink to="/contacts" variant="cream" className="px-4 py-2.5 text-[0.75rem]">
                  Написать обращение
                  <ArrowUpRight className="size-3.5" />
                </ChipLink>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-cream/20 pt-4 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-cream/55">
                <span>Режим работы</span>
                <span>{parkContacts.hours}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
