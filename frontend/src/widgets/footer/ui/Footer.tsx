import { Link } from 'react-router-dom';

import { footerColumns, parkContacts } from '@/shared/content/site';
import { ArrowUpRight } from '@/shared/ui/icons';
import { Logo } from '@/shared/ui/logo';
import { Marquee } from '@/shared/ui/marquee';

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <Marquee className="border-b border-cream/10 py-3" duration={40}>
        <span className="eyebrow px-6 text-cream/45">Парк Белинского · Пенза · с 1821 года</span>
        <span className="px-6 text-park-red">✳</span>
        <span className="eyebrow px-6 text-cream/45">Афиша · Карта · Аттракционы · Карта гостя</span>
        <span className="px-6 text-park-red">✳</span>
      </Marquee>

      <div className="mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-8 lg:px-10 xl:px-[100px]">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/55">
              Цифровое продолжение обновлённого парка: афиша, карта, аттракционы и история пространства.
            </p>

            <div className="mt-6 space-y-1.5 text-sm">
              <p className="text-cream/80">{parkContacts.address}</p>
              <a className="block text-cream/80 transition-colors hover:text-park-red" href={parkContacts.phoneHref}>
                {parkContacts.phone}
              </a>
              <a className="block text-cream/80 transition-colors hover:text-park-red" href={`mailto:${parkContacts.email}`}>
                {parkContacts.email}
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                { label: 'ВКонтакте', href: 'https://vk.com' },
                { label: 'Одноклассники', href: 'https://ok.ru' },
                { label: 'MAX', href: 'https://max.ru' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-1.5 border border-cream/20 px-3 py-1.5 text-[0.6875rem] uppercase tracking-wider text-cream/65 transition-colors hover:border-cream/60 hover:text-cream"
                >
                  {social.label}
                  <ArrowUpRight className="size-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ))}
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="eyebrow mb-4 text-cream/35">{column.title}</h3>
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={`${column.title}-${link.label}`}>
                    <Link className="link-underline text-[0.8125rem] text-cream/70 transition-colors hover:text-cream" to={link.to}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-cream/15 pt-5 text-[0.6875rem] text-cream/40 md:flex-row md:items-center md:justify-between">
          <p>© 2026 МАУ «ЦПКиО им. В. Г. Белинского»</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link className="link-underline hover:text-cream/70" to="/documents#privacy">
              Политика обработки персональных данных
            </Link>
            <Link className="link-underline hover:text-cream/70" to="/documents#privacy">
              Карта сайта
            </Link>
            <a className="link-underline hover:text-cream/70" href="#top">
              Наверх ↑
            </a>
          </div>
        </div>
      </div>

      <div className="pointer-events-none select-none overflow-hidden border-t border-cream/10">
        <p className="display whitespace-nowrap py-4 text-[13vw] leading-[0.8] text-cream/[0.05]">
          ПАРК БЕЛИНСКОГО
        </p>
      </div>
    </footer>
  );
}
