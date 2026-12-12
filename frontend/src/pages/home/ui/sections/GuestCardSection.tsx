import { ChipLink } from '@/shared/ui/chip-link';
import { Container } from '@/shared/ui/container';
import { ArrowUpRight, Ticket } from '@/shared/ui/icons';
import { Reveal } from '@/shared/ui/reveal';

export function GuestCardSection() {
  return (
    <section className="relative overflow-hidden bg-park-green py-14 text-cream lg:py-16">
      <div className="absolute inset-0 opacity-[0.12] dot-grid" />
      <div className="pointer-events-none absolute -right-20 top-1/2 hidden -translate-y-1/2 select-none font-display text-[12rem] leading-none text-cream/10 lg:block">
        −50%
      </div>

      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] xl:gap-16">
          <Reveal variant="left" threshold={0.2}>
            <div className="group relative mx-auto w-full max-w-[430px] [perspective:1200px]">
              <div className="absolute -inset-1.5 translate-x-3 translate-y-3 border border-tan" />
              <div className="relative aspect-[420/240] overflow-hidden bg-ink p-5 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:[transform:rotateY(-7deg)_rotateX(4deg)_scale(1.02)]">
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

                  <div>
                    <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-cream/45">Скидка</p>
                    <p className="display-tight mt-0.5 text-[2.4rem] leading-none text-cream">До 50%</p>
                  </div>

                  <div className="flex items-end justify-between">
                    <div>
                      <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-cream/40">Баланс</p>
                      <p className="mt-0.5 font-mono text-sm tracking-[0.14em] text-cream/85">•••• 1821</p>
                    </div>
                    <div className="flex gap-1.5">
                      <span className="size-5 rounded-full bg-park-red/80" />
                      <span className="size-5 rounded-full bg-tan/80" />
                      <span className="size-5 rounded-full bg-cream/30" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal variant="right" threshold={0.2}>
            <p className="eyebrow mb-4 flex items-center gap-2 text-cream/60">
              <span className="size-1.5 rounded-full bg-park-red" />
              04 — Экономия
            </p>
            <h2 className="display text-[clamp(1.8rem,3vw,2.6rem)] text-cream">Единая карта гостя</h2>
            <p className="mt-4 max-w-[560px] text-[0.9375rem] leading-relaxed text-cream/75">
              Работает в Парке Белинского и Детском парке. Проверка баланса и пополнение — на{' '}
              <a
                className="border-b border-cream/40 pb-0.5 text-cream transition-colors hover:border-cream"
                href="https://cli25.gkpay.ru"
                target="_blank"
                rel="noreferrer"
              >
                cli25.gkpay.ru
              </a>
              . Оплачивайте аттракционы со скидкой до 50% и без очереди в кассу.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ChipLink href="https://cli25.gkpay.ru" variant="cream" className="px-5 py-3">
                Проверить баланс
                <ArrowUpRight className="size-4" />
              </ChipLink>
              <ChipLink to="/guest-card" variant="outline-cream" className="px-5 py-3">
                Как оформить
              </ChipLink>
            </div>

            <div className="mt-8 grid max-w-[520px] grid-cols-3 gap-4 border-t border-cream/20 pt-4">
              {[
                { value: '2', label: 'пространства' },
                { value: '25', label: 'аттракционов' },
                { value: '0 ₽', label: 'за выпуск' },
              ].map((item) => (
                <div key={item.label}>
                  <p className="font-display text-xl">{item.value}</p>
                  <p className="mt-1 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-cream/45">{item.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
