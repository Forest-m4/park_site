import { Link } from 'react-router-dom';

import { attractions } from '@/shared/content/site';
import { ChipLink } from '@/shared/ui/chip-link';
import { Container } from '@/shared/ui/container';
import { ArrowUpRight, Check, Ticket } from '@/shared/ui/icons';
import { PageHero } from '@/shared/ui/page-hero';
import { Reveal } from '@/shared/ui/reveal';

const steps = [
  {
    step: '01',
    title: 'Оформите карту',
    text: 'Бесплатно в кассе парка или в Детском парке. Нужен только номер телефона.',
  },
  {
    step: '02',
    title: 'Пополните баланс',
    text: 'В кассе или онлайн на cli25.gkpay.ru — карта работает в обоих парках.',
  },
  {
    step: '03',
    title: 'Катайтесь со скидкой',
    text: 'Прикладывайте карту на входе — скидка до 50% на каждый билет.',
  },
];

const faq = [
  {
    q: 'Сколько стоит карта гостя?',
    a: 'Выпуск карты бесплатный. Вы платите только за пополнение баланса — минимальная сумма 100 ₽.',
  },
  {
    q: 'Где действует карта?',
    a: 'В Парке Белинского и Детском парке. На все аттракционы, кроме сезонных спецпредложений.',
  },
  {
    q: 'Можно вернуть остаток?',
    a: 'Да, неиспользованный остаток возвращается в кассе при предъявлении карты. Баланс не сгорает.',
  },
  {
    q: 'Есть ли скидки для многодетных и участников СВО?',
    a: 'Да. Дополнительные льготы описаны в разделе «Посетителям». Льготы суммируются с картой гостя только по правилам парка.',
  },
];

export function GuestCardPage() {
  return (
    <>
      <PageHero
        eyebrow="Карта гостя"
        title="Одна карта — два парка"
        breadcrumb="Карта гостя"
        tone="ink"
        image="/images/news-stage2.jpg"
        description="Единая карта гостя даёт скидку до 50% на аттракционы Парка Белинского и Детского парка. Баланс не сгорает, выпуск бесплатный, пополнение — онлайн."
        meta="Бесплатный выпуск · скидка до 50% · 25 аттракционов"
      >
        <ChipLink href="https://cli25.gkpay.ru" variant="cream" className="px-5 py-3">
          Проверить баланс
          <ArrowUpRight className="size-4" />
        </ChipLink>
      </PageHero>

      <section className="section-pad bg-cream">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] xl:gap-16">
            <Reveal variant="left" threshold={0.15}>
              <div className="group relative mx-auto w-full max-w-[430px] [perspective:1200px]">
                <div className="absolute -inset-1.5 translate-x-3 translate-y-3 bg-park-red" />
                <div className="relative aspect-[420/250] overflow-hidden bg-ink p-5 text-cream transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:[transform:rotateY(-7deg)_rotateX(4deg)_scale(1.02)]">
                  <div className="absolute -right-10 -top-12 size-40 rounded-full border border-cream/15" />
                  <div className="absolute -right-2 -top-4 size-24 rounded-full border border-cream/10" />
                  <div className="absolute bottom-0 right-0 h-24 w-32 opacity-20 [background-image:repeating-linear-gradient(45deg,#f5efe3_0,#f5efe3_1px,transparent_1px,transparent_7px)]" />
                  <div className="flex h-full flex-col justify-between">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-cream/50">Парк Белинского</p>
                        <p className="mt-1 font-display text-[0.8125rem] uppercase tracking-[0.14em]">Карта гостя</p>
                      </div>
                      <Ticket className="size-6 text-tan" />
                    </div>
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-cream/40">Скидка</p>
                        <p className="display-tight text-[2.2rem] leading-none">До 50%</p>
                      </div>
                      <div className="text-right">
                        <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-cream/40">Баланс</p>
                        <p className="mt-1 font-mono text-sm tracking-[0.14em] text-cream/85">•••• 1821</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <div>
              <Reveal>
                <p className="eyebrow flex items-center gap-2 text-park-red">
                  <span className="h-px w-8 bg-park-red" /> Как это работает
                </p>
              </Reveal>
              <Reveal delay={60}>
                <h2 className="mt-3 display text-[clamp(1.8rem,3vw,2.6rem)]">Три шага до скидки</h2>
              </Reveal>
              <div className="mt-7 space-y-0">
                {steps.map((item, index) => (
                  <Reveal key={item.step} delay={index * 80}>
                    <div className="flex gap-5 border-t border-ink/15 py-5 last:border-b">
                      <span className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-park-red">{item.step}</span>
                      <div>
                        <h3 className="text-[1.0625rem] font-semibold">{item.title}</h3>
                        <p className="mt-1.5 text-[0.875rem] leading-relaxed text-muted">{item.text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={120}>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ChipLink href="https://cli25.gkpay.ru" variant="green" className="px-5 py-3">
                    Пополнить онлайн
                    <ArrowUpRight className="size-4" />
                  </ChipLink>
                  <ChipLink to="/attractions" variant="outline-ink" className="px-5 py-3">
                    Аттракционы и цены
                  </ChipLink>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-cream-2 py-14">
        <Container>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { value: '2', label: 'парка', note: 'Белинского и Детский' },
              { value: '25', label: 'аттракционов', note: 'скидка до 50%' },
              { value: '0 ₽', label: 'выпуск карты', note: 'баланс не сгорает' },
            ].map((item, index) => (
              <Reveal key={item.label} delay={index * 70}>
                <div className="border border-ink/12 bg-white p-6">
                  <p className="display-tight text-[2.2rem]">{item.value}</p>
                  <p className="mt-1 text-sm font-medium">{item.label}</p>
                  <p className="mt-1 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-muted">{item.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-pad bg-white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <p className="eyebrow flex items-center gap-2 text-muted">
                <span className="size-1.5 rounded-full bg-park-red" /> Цены со скидкой
              </p>
              <h2 className="mt-3 display text-[clamp(1.6rem,2.6vw,2.2rem)]">Сколько экономим</h2>
              <div className="mt-6 border-t border-ink/15">
                <div className="hidden grid-cols-[1fr_90px_90px] gap-4 border-b border-ink/15 py-2.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-muted sm:grid">
                  <span>Аттракцион</span>
                  <span className="text-right">Билет</span>
                  <span className="text-right">По карте</span>
                </div>
                {attractions.slice(0, 5).map((item) => (
                  <Link
                    key={item.id}
                    to="/attractions"
                    className="group grid grid-cols-[1fr_70px_70px] items-center gap-3 border-b border-ink/10 py-3 sm:grid-cols-[1fr_90px_90px] sm:gap-4"
                  >
                    <span className="flex items-center gap-3">
                      <img src={item.image} alt="" className="size-10 shrink-0 object-cover" loading="lazy" />
                      <span className="min-w-0">
                        <span className="block truncate text-[0.875rem] font-medium transition-colors group-hover:text-park-green">
                          {item.name}
                        </span>
                        <span className="font-mono text-[0.5rem] uppercase tracking-[0.08em] text-muted">{item.age}</span>
                      </span>
                    </span>
                    <span className="text-right font-mono text-[0.6875rem] text-muted line-through">{item.price} ₽</span>
                    <span className="text-right font-mono text-[0.6875rem] font-semibold text-park-green">{item.priceDiscount} ₽</span>
                  </Link>
                ))}
              </div>
              <Link to="/attractions" className="mt-4 inline-flex items-center gap-1.5 text-[0.75rem] text-ink/70 hover:text-park-red">
                Все цены <ArrowUpRight className="size-3.5" />
              </Link>
            </div>

            <div>
              <p className="eyebrow flex items-center gap-2 text-muted">
                <span className="size-1.5 rounded-full bg-park-green" /> Вопросы и ответы
              </p>
              <h2 className="mt-3 display text-[clamp(1.6rem,2.6vw,2.2rem)]">Коротко о главном</h2>
              <div className="mt-6">
                {faq.map((item, index) => (
                  <Reveal key={item.q} delay={index * 60}>
                    <details className="group border-b border-ink/15 py-4">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[0.9375rem] font-medium">
                        {item.q}
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center border border-ink/25 transition-colors group-open:border-park-red group-open:bg-park-red group-open:text-cream">
                          <span className="text-xs leading-none group-open:hidden">+</span>
                          <span className="hidden text-xs leading-none group-open:block">−</span>
                        </span>
                      </summary>
                      <p className="mt-2.5 pr-8 text-[0.8125rem] leading-relaxed text-muted">{item.a}</p>
                    </details>
                  </Reveal>
                ))}
              </div>
              <div className="mt-5 flex items-start gap-2 text-[0.6875rem] leading-relaxed text-muted">
                <Check className="mt-0.5 size-3.5 shrink-0 text-park-green" />
                Льготы и правила посещения — в разделе «Посетителям».
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
