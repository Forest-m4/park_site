import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import { news, events, attractions, navPrimary } from '@/shared/content/site';
import { ArrowRight, Search } from '@/shared/ui/icons';

type SearchDialogProps = {
  open: boolean;
  onClose: () => void;
};

type Result = {
  title: string;
  meta: string;
  to: string;
};

const quickLinks: Result[] = [
  { title: 'Афиша событий', meta: 'Раздел', to: '/events' },
  { title: 'Интерактивная карта', meta: 'Раздел', to: '/map' },
  { title: 'Аттракционы и цены', meta: 'Раздел', to: '/attractions' },
  { title: 'Карта гостя', meta: 'Раздел', to: '/guest-card' },
];

const pool: Result[] = [
  ...news.map((item) => ({ title: item.title, meta: 'Новость', to: `/news/${item.slug}` })),
  ...events.map((item) => ({ title: item.title, meta: 'Событие', to: '/events' })),
  ...attractions.map((item) => ({ title: item.name, meta: 'Аттракцион', to: '/attractions' })),
  ...navPrimary.map((item) => ({ title: item.label, meta: 'Раздел', to: item.to })),
];

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 380);
    return () => window.clearTimeout(timer);
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return quickLinks;
    return pool.filter((item) => `${item.title} ${item.meta}`.toLowerCase().includes(q)).slice(0, 8);
  }, [query]);

  return (
    <div
      className={`search-dialog ${open ? 'is-open' : ''}`}
      aria-hidden={!open}
      {...(!open ? { inert: true } : {})}
    >
      <button
        type="button"
        aria-label="Закрыть поиск"
        onClick={onClose}
        className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
      />
      <div className="relative mx-auto mt-[12vh] w-[min(92vw,720px)] border border-ink/10 bg-cream shadow-[0_40px_120px_rgba(20,22,17,.45)]">
        <div className="flex items-center gap-3 border-b border-ink/15 px-5 py-4">
          <Search className="size-5 text-park-red" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Найти событие, новость, аттракцион…"
            className="w-full bg-transparent text-lg outline-none placeholder:text-muted/70"
            aria-label="Поиск по сайту"
          />
          <button type="button" onClick={onClose} className="eyebrow border border-ink/20 px-2.5 py-1.5 text-muted hover:border-ink hover:text-ink">
            ESC
          </button>
        </div>

        <div className="max-h-[52vh] overflow-y-auto px-2 py-2">
          {results.length === 0 && (
            <p className="px-4 py-8 text-center text-sm text-muted">
              Ничего не нашлось. Попробуйте «джаз», «карта» или «карусель».
            </p>
          )}

          {results.map((item, index) => (
            <Link
              key={`${item.to}-${item.title}`}
              to={item.to}
              onClick={onClose}
              className="group flex items-center justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-ink hover:text-cream"
              style={{ animationDelay: `${index * 30}ms` }}
            >
              <span className="flex items-baseline gap-3">
                <span className="font-mono text-[0.625rem] uppercase tracking-[0.16em] opacity-45">{item.meta}</span>
                <span className="text-[0.9375rem]">{item.title}</span>
              </span>
              <ArrowRight className="size-4 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
            </Link>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-ink/15 px-5 py-3">
          <span className="eyebrow text-muted">Парк Белинского · поиск</span>
          <span className="eyebrow text-muted">Enter ↵</span>
        </div>
      </div>
    </div>
  );
}
