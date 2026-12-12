import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { parkContacts } from '@/shared/content/site';

type MegaMenuProps = {
  open: boolean;
  onClose: () => void;
};

const quickTags = [
  { label: 'Афиша событий', to: '/events' },
  { label: 'Аттракционы', to: '/attractions' },
  { label: 'Карта гостя', to: '/guest-card' },
  { label: 'Льготы', to: '/visitors#benefits' },
  { label: 'Фотогалерея', to: '/about#gallery' },
];

const mainLinks = [
  { label: 'Афиша событий', to: '/events' },
  { label: 'Аттракционы и тарифы', to: '/attractions' },
  { label: 'Правила и льготы', to: '/visitors#benefits' },
  { label: 'Карта гостя', to: '/guest-card' },
];

const aboutLinks = [
  { label: 'История парка', to: '/about' },
  { label: 'Команда парка', to: '/about#team' },
  { label: 'Другие пространства', to: '/about#spaces' },
];

const infoLinks = [
  { label: 'Официальная информация', to: '/documents' },
  { label: 'Руководство и учредитель', to: '/documents#charter' },
  { label: 'Документы', to: '/documents' },
  { label: 'Контакты', to: '/contacts' },
];

const searchable = [...quickTags, ...mainLinks, ...aboutLinks, ...infoLinks];

export function MegaMenu({ open, onClose }: MegaMenuProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const hint = useMemo(() => query.trim().toLowerCase(), [query]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hint) return;
    const found = searchable.find((item) => item.label.toLowerCase().includes(hint));
    if (found) {
      navigate(found.to);
      onClose();
      setQuery('');
    }
  };

  const go = (to: string) => {
    navigate(to);
    onClose();
  };

  return (
    <>
      <div
        className={`drawer-overlay ${open ? 'is-open' : ''}`}
        onClick={onClose}
        aria-hidden={!open}
      />
      <aside
        className={`drawer ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        aria-label="Меню сайта"
        {...(!open ? { inert: true } : {})}
      >
        <div>
          <div className="drawer__top">
            <div className="drawer__brand">
              <svg width="32" height="32" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="24" cy="21" r="15" />
                <circle cx="24" cy="21" r="9" />
                <circle cx="24" cy="21" r="2.5" />
                <line x1="24" y1="6" x2="24" y2="36" />
                <line x1="9" y1="21" x2="39" y2="21" />
                <path d="M13 43L24 21L35 43" />
              </svg>
              <span>Парк Белинского</span>
            </div>
            <button className="drawer__close" onClick={onClose} aria-label="Закрыть меню" type="button">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div className="drawer__search-wrap">
            <form className="drawer__search-form" onSubmit={onSubmit} role="search">
              <input
                type="text"
                className="drawer__search-input"
                placeholder="Поиск по сайту"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Поиск по сайту"
              />
              <button type="submit" className="drawer__search-submit">Найти</button>
            </form>
            <div className="drawer__search-tags">
              {quickTags.map((tag) => (
                <Link key={tag.label} to={tag.to} className="drawer__tag" onClick={onClose}>
                  {tag.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="drawer__grid">
            <div>
              <div className="drawer__col-title">Посетителю</div>
              <ul className="drawer__big-list">
                {mainLinks.map((item) => (
                  <li key={item.label}>
                    <Link to={item.to} className="drawer__big-link" onClick={onClose}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="drawer__right-stack">
              <div>
                <div className="drawer__col-title">О парке</div>
                <ul className="drawer__sub-list">
                  {aboutLinks.map((item) => (
                    <li key={item.label}>
                      <Link to={item.to} className="drawer__sub-link" onClick={onClose}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="drawer__col-title">Информация</div>
                <ul className="drawer__sub-list">
                  {infoLinks.map((item) => (
                    <li key={item.label}>
                      <Link to={item.to} className="drawer__sub-link" onClick={onClose}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="drawer__footer">
          <div className="drawer__contacts">
            <a href={parkContacts.phoneHref} className="drawer__contact-link">{parkContacts.phone}</a>
            <a href={`mailto:${parkContacts.email}`} className="drawer__contact-email">{parkContacts.email}</a>
          </div>

          <div className="drawer__socials">
            <a href="https://vk.com/parkbelinskogo" className="drawer__social-pill" target="_blank" rel="noreferrer">ВКонтакте</a>
            <a href="https://t.me/parkbelinskogo" className="drawer__social-pill" target="_blank" rel="noreferrer">Telegram</a>
          </div>
        </div>
      </aside>
    </>
  );
}
