import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';

import { megaMenu, parkContacts } from '@/shared/content/site';
import { ArrowUpRight, Close } from '@/shared/ui/icons';
import { Logo } from '@/shared/ui/logo';

type MegaMenuProps = {
  open: boolean;
  onClose: () => void;
};

export function MegaMenu({ open, onClose }: MegaMenuProps) {
  const columns = megaMenu.map((column, columnIndex) => ({
    ...column,
    items: column.items.map((item, itemIndex) => ({
      ...item,
      index:
        megaMenu.slice(0, columnIndex).reduce((sum, previous) => sum + previous.items.length, 0) +
        itemIndex +
        1,
    })),
  }));

  return (
    <div
      className={`mega ${open ? 'is-open' : ''}`}
      aria-hidden={!open}
      {...(!open ? { inert: true } : {})}
    >
      <div className="absolute inset-0 bg-ink" />
      <div className="absolute inset-0 opacity-[0.08] dot-grid" />

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-cream/15 px-5 py-4 sm:px-8 lg:px-10 xl:px-[100px]">
          <Logo tone="light" />
          <button
            type="button"
            onClick={onClose}
            className="group flex items-center gap-3 border border-cream/25 px-4 py-2.5 text-cream transition-colors hover:border-park-red hover:bg-park-red"
          >
            <span className="eyebrow">Закрыть [ESC]</span>
            <Close className="size-4 transition-transform duration-500 group-hover:rotate-90" />
          </button>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[1.45fr_1fr]">
          <div className="flex min-h-0 flex-col justify-between overflow-y-auto px-5 py-8 sm:px-8 lg:px-10 lg:py-10 xl:px-[100px]">
            <div>
              <p className="eyebrow text-cream/45">Навигация по парку</p>
              <div className="mt-7 grid gap-8 sm:grid-cols-3">
                {columns.map((column) => (
                  <div key={column.title}>
                    <h3 className="eyebrow mb-4 text-park-red">{column.title}</h3>
                    <ul className="space-y-1">
                      {column.items.map((item) => {
                        return (
                          <li key={item.label}>
                            <Link
                              to={item.to}
                              onClick={onClose}
                              className="menu-link group flex items-start justify-between gap-3 border-b border-cream/10 py-2.5 text-[0.9375rem] leading-snug text-cream/85 transition-colors hover:text-cream"
                              style={{ '--i': item.index } as CSSProperties}
                            >
                              <span>{item.label}</span>
                              <ArrowUpRight className="mt-0.5 size-4 shrink-0 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-cream/15 pt-5">
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-[0.8125rem] text-cream/60">
                <span>{parkContacts.address}</span>
                <a className="link-underline" href={parkContacts.phoneHref}>
                  {parkContacts.phone}
                </a>
                <a className="link-underline" href={`mailto:${parkContacts.email}`}>
                  {parkContacts.email}
                </a>
              </div>
              <span className="eyebrow text-cream/40">Ежедневно 10:00–19:00</span>
            </div>
          </div>

          <div className="relative hidden overflow-hidden border-l border-cream/15 lg:block">
            <img
              src="/images/hero-park.jpg"
              alt=""
              className="absolute inset-0 size-full object-cover opacity-70"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-moss/55" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
            <div className="relative flex h-full flex-col justify-between p-8">
              <span className="eyebrow text-cream/70">Пенза · Карла Маркса, 1</span>
              <div>
                <p className="display text-4xl text-cream xl:text-5xl">
                  Гулять
                  <br />
                  допоздна
                </p>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/70">
                  Тёплый свет, дубовые аллеи и музыка у «Башен-жёлудей» — парк работает каждый день.
                </p>
                <div className="mt-6 flex items-center gap-2 text-cream">
                  <span className="size-2 animate-pulse rounded-full bg-park-red" />
                  <span className="eyebrow">Сейчас открыто</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
