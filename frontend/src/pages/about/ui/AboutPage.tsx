import { Link } from 'react-router-dom';

import { ChipLink } from '@/shared/ui/chip-link';
import { Container } from '@/shared/ui/container';
import { ArrowUpRight, MapPin } from '@/shared/ui/icons';
import { PageHero } from '@/shared/ui/page-hero';
import { Reveal } from '@/shared/ui/reveal';
import { SectionHeading } from '@/shared/ui/section-heading';
import { SplitText } from '@/shared/ui/split-text';

const timeline = [
  {
    year: '1821',
    title: 'Основание парка',
    text: 'Парк заложен как городской общественный сад на месте бывшего кладбища. Со временем он стал главным местом отдыха Пензы.',
  },
  {
    year: '1970-е',
    title: 'Планетарий и аллеи',
    text: 'Появляются Планетарий, колесо обозрения и классические аттракционы. Формируется радиально-кольцевая планировка.',
  },
  {
    year: '2024',
    title: 'I очередь реконструкции',
    text: 'Входная площадь развёрнута к Планетарию, установлены гранитные пилоны со светящимися коронами и терракотовая пергола с качелями.',
  },
  {
    year: '2025',
    title: 'II очередь',
    text: 'В глубине парка открылись новая танцплощадка с перфорированными «Башнями-жёлудями» и камерный «Тайный сад».',
  },
];

const places = [
  {
    title: 'Входная площадь',
    text: 'Гранитные пилоны, световые короны и пергола — новый парадный вход со стороны Карла Маркса.',
    image: '/images/news-stage2.jpg',
    tag: 'I очередь',
  },
  {
    title: 'Терракотовая пергола',
    text: 'Ажурная конструкция с качелями и тёплым светом: место встреч и фотографий.',
    image: '/images/history-2.jpg',
    tag: 'I очередь',
  },
  {
    title: '«Башни-жёлуди»',
    text: 'Перфорированные башни над новой танцплощадкой: днём — тень, вечером — световая партитура.',
    image: '/images/history-3.jpg',
    tag: 'II очередь',
  },
];

const gallery = [
  '/images/hero-park.jpg',
  '/images/news-stage2.jpg',
  '/images/history-2.jpg',
  '/images/history-3.jpg',
  '/images/event-newyear.jpg',
  '/images/attraction-featured.jpg',
];

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="О парке"
        title="История с 1821 года"
        breadcrumb="О парке"
        tone="ink"
        image="/images/hero-park.jpg"
        description="Старейший парк Пензы — и одно из самых молодых общественных пространств города. Мы бережём историю и продолжаем её в новой архитектуре."
        meta="Пенза · ул. Карла Маркса, 1 · 6,2 га"
      >
        <div className="flex flex-wrap gap-3">
          <ChipLink href="#renovation" variant="cream" className="px-4 py-2.5 text-[0.75rem]">
            Реконструкция
          </ChipLink>
          <ChipLink href="#gallery" variant="outline-cream" className="px-4 py-2.5 text-[0.75rem]">
            Фотогалерея
          </ChipLink>
        </div>
      </PageHero>

      <section className="section-pad bg-cream">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_0.85fr] xl:gap-16">
            <div>
              <Reveal>
                <p className="eyebrow flex items-center gap-2 text-muted">
                  <span className="size-1.5 rounded-full bg-park-red" /> Более двух веков
                </p>
              </Reveal>
              <SplitText text="Парк, который помнит город" className="mt-3 display max-w-[620px] text-[clamp(1.9rem,3.2vw,2.9rem)]" />
              <Reveal delay={80}>
                <div className="mt-6 max-w-[620px] space-y-4 text-[0.9375rem] leading-relaxed text-muted">
                  <p>
                    Парк Белинского — центральное общественное пространство Пензы. Он был основан в 1821 году и с
                    тех пор несколько раз менял облик: от классического городского сада до парка аттракционов и,
                    наконец, до современного круглогодичного пространства.
                  </p>
                  <p>
                    Сегодня здесь соседствуют Планетарий, исторические аллеи, новая входная площадь и камерные
                    зоны в глубине парка. Мы продолжаем реконструкцию так, чтобы сохранить дубовую вязь, тень
                    старых аллей и ощущение «большого города в маленьком парке».
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal variant="right" threshold={0.1}>
              <div className="relative">
                <img src="/images/history-3.jpg" alt="Башни-жёлуди" className="aspect-[4/5] w-full object-cover" loading="lazy" />
                <div className="absolute -bottom-4 -left-4 max-w-[220px] bg-park-red p-4 text-cream">
                  <p className="font-display text-2xl leading-none">6,2 га</p>
                  <p className="mt-1.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-cream/70">
                    территория парка после двух очередей
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-14 border-t border-ink/15 pt-8">
            <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {timeline.map((item, index) => (
                <Reveal key={item.year} delay={index * 80}>
                  <div className="group">
                    <div className="flex items-center gap-3">
                      <span className="display-tight text-[1.8rem] text-park-green transition-colors group-hover:text-park-red">
                        {item.year}
                      </span>
                      <span className="h-px flex-1 bg-ink/15" />
                    </div>
                    <h3 className="mt-3 text-[0.9375rem] font-semibold">{item.title}</h3>
                    <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section id="renovation" className="scroll-mt-24 bg-white py-14 lg:py-16">
        <Container>
          <SectionHeading
            eyebrow="Реконструкция · I–II очереди"
            title="Новый образ парка"
            description="Архитектурное бюро «ВЕЩЬ!» предложило язык, в котором историческая дубовая вязь встречается с перфорацией, терракотой и тёплым светом."
            action={
              <Link to="/news/itogi-vtoroy-ocheredi" className="group inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[0.75rem] hover:border-park-red hover:text-park-red">
                Отчёт о благоустройстве
                <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            }
          />

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {places.map((place, index) => (
              <Reveal key={place.title} delay={index * 80}>
                <article className="group relative overflow-hidden bg-ink">
                  <img
                    src={place.image}
                    alt={place.title}
                    className="aspect-[4/3] w-full object-cover opacity-85 transition-all duration-[1.1s] group-hover:scale-105 group-hover:opacity-100"
                    loading="lazy"
                  />
                  <span className="absolute left-3 top-3 bg-cream/90 px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.12em] backdrop-blur">
                    {place.tag}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/60 to-transparent p-4 pt-12">
                    <h3 className="text-[1.0625rem] font-semibold text-cream">{place.title}</h3>
                    <p className="mt-1 text-[0.75rem] leading-relaxed text-cream/65">{place.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 grid gap-6 border border-ink/12 bg-cream p-6 sm:grid-cols-3">
            {[
              { value: '2', label: 'очереди реконструкции', note: '2024–2025' },
              { value: '6,2', label: 'гектара территории', note: 'включая Тайный сад' },
              { value: '81', label: 'отчёт благоустройства', note: 'в разделе «Документы»' },
            ].map((item) => (
              <div key={item.label}>
                <p className="display-tight text-[2rem]">{item.value}</p>
                <p className="mt-1 text-sm font-medium">{item.label}</p>
                <p className="mt-0.5 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-muted">{item.note}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="gallery" className="scroll-mt-24 section-pad bg-cream">
        <Container>
          <SectionHeading eyebrow="Фотогалерея" title="Парк в разные сезоны" description="Аллеи, пергола, башни и аттракционы — глазами гостей и фотографов парка." />
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
            {gallery.map((src, index) => (
              <Reveal key={src} delay={index * 50} variant={index % 2 === 0 ? 'up' : 'scale'}>
                <div className="group relative overflow-hidden bg-cream-2">
                  <img
                    src={src}
                    alt={`Парк Белинского, фото ${index + 1}`}
                    className={`w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105 ${
                      index === 0 ? 'aspect-[4/5]' : 'aspect-square'
                    }`}
                    loading="lazy"
                  />
                  <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/15" />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="team" className="scroll-mt-24 bg-cream-2 py-14">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="eyebrow flex items-center gap-2 text-muted">
                <span className="size-1.5 rounded-full bg-park-red" /> Учреждение
              </p>
              <h2 className="mt-3 display text-[clamp(1.6rem,2.6vw,2.2rem)]">Руководство и структура</h2>
              <p className="mt-4 max-w-[520px] text-[0.9375rem] leading-relaxed text-muted">
                МАУ «Центральный парк культуры и отдыха им. В. Г. Белинского» — муниципальное автономное
                учреждение. Официальные документы, устав и приказы доступны в разделе «Документы».
              </p>
              <div className="mt-6 space-y-3">
                {[
                  { role: 'Директор парка', note: 'Общее руководство, обращения граждан' },
                  { role: 'Заместитель директора', note: 'Благоустройство и эксплуатация' },
                  { role: 'Пресс-служба', note: 'Аккредитация, новости, фотоматериалы' },
                ].map((item) => (
                  <div key={item.role} className="flex items-center justify-between gap-4 border-b border-ink/15 pb-3">
                    <div>
                      <p className="text-[0.875rem] font-medium">{item.role}</p>
                      <p className="mt-0.5 text-[0.6875rem] text-muted">{item.note}</p>
                    </div>
                    <Link to="/contacts" className="text-[0.6875rem] text-park-green hover:text-ink">
                      Связаться
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <Reveal variant="right">
              <div className="relative h-full min-h-[280px] overflow-hidden bg-moss">
                <img src="/images/news-stage2.jpg" alt="" className="absolute inset-0 size-full object-cover opacity-55" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                <div className="relative flex h-full flex-col justify-end p-6 text-cream">
                  <MapPin className="size-5 text-park-red" />
                  <p className="mt-3 font-display text-xl leading-tight">Пенза, ул. Карла Маркса, 1</p>
                  <p className="mt-2 text-[0.8125rem] leading-relaxed text-cream/65">
                    Главный вход — со стороны Карла Маркса. Второй вход — с Олимпийской аллеи.
                  </p>
                  <Link to="/map" className="mt-4 inline-flex w-fit items-center gap-1.5 border-b border-cream/40 pb-1 text-[0.75rem] hover:border-cream">
                    Открыть карту <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
