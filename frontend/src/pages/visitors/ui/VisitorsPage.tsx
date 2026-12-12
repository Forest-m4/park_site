import { Link } from 'react-router-dom';

import { parkContacts } from '@/shared/content/site';
import { ChipLink } from '@/shared/ui/chip-link';
import { Container } from '@/shared/ui/container';
import { ArrowUpRight, Check, Clock, MapPin, Phone, Ticket } from '@/shared/ui/icons';
import { PageHero } from '@/shared/ui/page-hero';
import { Reveal } from '@/shared/ui/reveal';
import { SectionHeading } from '@/shared/ui/section-heading';

const benefits = [
  {
    title: 'Участники СВО и их семьи',
    text: 'Скидка 50% на аттракционы при предъявлении удостоверения. Действует на кассе парка.',
  },
  {
    title: 'Многодетные семьи',
    text: 'Скидка 30% на детские аттракционы при предъявлении удостоверения многодетной семьи.',
  },
  {
    title: 'Дети до 3 лет',
    text: 'Бесплатно на детских аттракционах в сопровождении взрослого, если иное не указано в правилах аттракциона.',
  },
  {
    title: 'Ветераны и пенсионеры',
    text: 'Скидка 30% на семейные аттракционы по будням при предъявлении документа.',
  },
];

const rules = [
  'Вход в парк свободный, территория открыта ежедневно с 06:00 до 23:00.',
  'Аттракционы работают с 10:00 до 19:00, кассы закрываются в 18:30.',
  'Дети до 7 лет допускаются на аттракционы только в сопровождении взрослых.',
  'Оплата аттракционов — в кассе или по карте гостя. Билет действителен на один сеанс.',
  'Запрещено курить, распивать алкоголь и выгуливать животных вне специальных зон.',
  'Фото- и видеосъёмка для коммерческих целей — по согласованию с пресс-службой.',
];

export function VisitorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Посетителям"
        title="Перед визитом"
        breadcrumb="Посетителям"
        tone="ink"
        image="/images/history-2.jpg"
        description="Режим работы, льготы, правила посещения и доступная среда — всё, что нужно знать, чтобы провести день в парке спокойно."
        meta="Ежедневно · вход свободный · аттракционы 10:00–19:00"
      >
        <div className="flex flex-wrap gap-3">
          <ChipLink href="#hours" variant="cream" className="px-4 py-2.5 text-[0.75rem]">
            Режим работы
          </ChipLink>
          <ChipLink href="#benefits" variant="outline-cream" className="px-4 py-2.5 text-[0.75rem]">
            Льготы
          </ChipLink>
        </div>
      </PageHero>

      <section id="hours" className="scroll-mt-24 bg-cream py-12 lg:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <SectionHeading
                eyebrow="Режим работы"
                title="Когда открыто"
                description="Парк открыт круглый год. Аттракционы работают по погоде: в сильный мороз или ветер часть может быть временно закрыта."
              />

              <div className="mt-7 overflow-hidden border border-ink/12 bg-white">
                {[
                  { label: 'Парк', time: '06:00–23:00', note: 'ежедневно' },
                  { label: 'Аттракционы', time: '10:00–19:00', note: 'ежедневно' },
                  { label: 'Кассы', time: '10:00–18:30', note: 'до 30 минут до закрытия' },
                  { label: 'Администрация', time: '09:00–18:00', note: 'пн–пт, обед 13:00–14:00' },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-4 border-b border-ink/10 px-5 py-3.5 last:border-b-0">
                    <span className="text-[0.875rem] font-medium">{row.label}</span>
                    <span className="text-right">
                      <span className="block font-mono text-[0.8125rem]">{row.time}</span>
                      <span className="block font-mono text-[0.5rem] uppercase tracking-[0.1em] text-muted">{row.note}</span>
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-start gap-3 bg-park-green/10 p-4">
                <Clock className="mt-0.5 size-4 shrink-0 text-park-green" />
                <p className="text-[0.75rem] leading-relaxed text-ink/75">
                  В праздничные дни режим работы может меняться. Актуальное расписание публикуется в афише
                  и в новостях парка.
                </p>
              </div>
            </div>

            <Reveal variant="right">
              <div className="flex h-full flex-col gap-4">
                <div className="relative overflow-hidden bg-park-red p-6 text-cream">
                  <div className="absolute -right-8 -top-10 size-32 rounded-full border border-cream/15" />
                  <p className="eyebrow text-cream/60">Контакты</p>
                  <p className="mt-3 text-[1.1rem] font-semibold leading-tight">Администрация парка</p>
                  <div className="mt-4 space-y-2.5 text-[0.8125rem]">
                    <p className="flex items-start gap-2">
                      <MapPin className="mt-0.5 size-3.5 shrink-0" /> {parkContacts.address}
                    </p>
                    <a className="flex items-center gap-2 hover:underline" href={parkContacts.phoneHref}>
                      <Phone className="size-3.5" /> {parkContacts.phone}
                    </a>
                    <a className="flex items-center gap-2 break-all hover:underline" href={`mailto:${parkContacts.email}`}>
                      {parkContacts.email}
                    </a>
                  </div>
                  <Link to="/contacts" className="mt-5 inline-flex items-center gap-1.5 border-b border-cream/40 pb-1 text-[0.75rem] hover:border-cream">
                    Интернет-приёмная <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>

                <div className="border border-ink/12 p-5">
                  <p className="eyebrow text-muted">Билеты</p>
                  <p className="mt-2 text-[0.9375rem] font-medium">Единый билет — от 180 ₽</p>
                  <p className="mt-1.5 text-[0.75rem] leading-relaxed text-muted">
                    Детские аттракционы — от 180 ₽, семейные — от 300 ₽. По карте гостя скидка до 50%.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <ChipLink to="/attractions" variant="ink" className="px-3.5 py-2 text-[0.6875rem]">
                      <Ticket className="size-3.5" /> Цены
                    </ChipLink>
                    <ChipLink to="/guest-card" variant="outline-ink" className="px-3.5 py-2 text-[0.6875rem]">
                      Карта гостя
                    </ChipLink>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section id="benefits" className="scroll-mt-24 bg-cream-2 py-12 lg:py-16">
        <Container>
          <SectionHeading
            eyebrow="Льготы"
            title="Кому скидка"
            description="Льготы предоставляются при предъявлении документа на кассе парка. Не суммируются с другими акциями, если не указано иное."
          />
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {benefits.map((item, index) => (
              <Reveal key={item.title} delay={index * 70}>
                <div className="flex h-full gap-4 border border-ink/12 bg-white p-5">
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-park-green text-cream">
                    <Check className="size-3.5" />
                  </span>
                  <div>
                    <h3 className="text-[0.9375rem] font-semibold">{item.title}</h3>
                    <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="rules" className="scroll-mt-24 bg-white py-12 lg:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionHeading
                eyebrow="Правила посещения"
                title="Чтобы всем было спокойно"
                description="Правила действуют на всей территории парка и направлены на безопасность и комфорт гостей."
              />
              <div className="mt-6 flex flex-wrap gap-2">
                <ChipLink to="/documents#rules" variant="outline-ink" className="px-3.5 py-2 text-[0.6875rem]">
                  Полные правила (PDF)
                </ChipLink>
                <ChipLink to="/documents" variant="outline-ink" className="px-3.5 py-2 text-[0.6875rem]">
                  Документы
                </ChipLink>
              </div>
            </div>

            <ol className="border-t border-ink/15">
              {rules.map((rule, index) => (
                <Reveal key={rule} delay={index * 50}>
                  <li className="flex gap-4 border-b border-ink/15 py-3.5">
                    <span className="font-mono text-[0.5625rem] text-muted">{String(index + 1).padStart(2, '0')}</span>
                    <span className="text-[0.875rem] leading-relaxed">{rule}</span>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section id="accessibility" className="scroll-mt-24 bg-cream py-12 lg:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
            <Reveal>
              <div className="relative overflow-hidden bg-moss p-6 text-cream sm:p-8">
                <img src="/images/history-2.jpg" alt="" className="absolute inset-0 size-full object-cover opacity-25" loading="lazy" />
                <div className="relative">
                  <p className="eyebrow text-cream/55">Доступная среда</p>
                  <h2 className="mt-3 font-display text-2xl leading-tight">Парк без барьеров</h2>
                  <p className="mt-3 max-w-[420px] text-[0.8125rem] leading-relaxed text-cream/70">
                    Входная площадь и главные аллеи адаптированы для маломобильных гостей. Часть лавочек
                    оборудована подлокотниками, есть места отдыха с навесами.
                  </p>
                  <ul className="mt-5 space-y-2 text-[0.75rem] text-cream/80">
                    {['Плавные съезды на главных маршрутах', 'Адаптированные лавочки и зоны отдыха', 'Помощь сотрудника парка по запросу'].map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <Check className="size-3.5 text-park-green" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <div>
              <p className="eyebrow flex items-center gap-2 text-muted">
                <span className="size-1.5 rounded-full bg-park-red" /> Клубные формирования
              </p>
              <h2 className="mt-3 display text-[clamp(1.5rem,2.4vw,2rem)]">Занятия в парке</h2>
              <p className="mt-3 text-[0.875rem] leading-relaxed text-muted">
                На территории работают клубы и секции: скандинавская ходьба, йога на открытом воздухе,
                шахматный клуб и детские творческие мастерские. Расписание — в афише.
              </p>
              <div className="mt-5 space-y-2">
                {[
                  { title: 'Скандинавская ходьба', time: 'Сб и Вс · 09:00' },
                  { title: 'Йога на траве', time: 'Ср · 19:00 (лето)' },
                  { title: 'Шахматный клуб', time: 'Павильон у перголы' },
                ].map((item) => (
                  <div key={item.title} className="flex items-center justify-between gap-3 border-b border-ink/15 py-3">
                    <span className="text-[0.875rem]">{item.title}</span>
                    <span className="font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-muted">{item.time}</span>
                  </div>
                ))}
              </div>
              <Link to="/events" className="mt-4 inline-flex items-center gap-1.5 text-[0.75rem] text-park-green hover:text-ink">
                Смотреть афишу <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
