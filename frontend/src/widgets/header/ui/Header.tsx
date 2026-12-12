import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

import { useEscape, useLockBodyScroll } from '@/shared/lib/useOverlay';
import { MegaMenu } from './MegaMenu';

const navItems = [
  { label: 'О парке', to: '/about', hasChevron: true },
  { label: 'Афиша', to: '/events' },
  { label: 'Новости', to: '/news' },
  { label: 'Карта', to: '/map' },
  { label: 'Аттракционы', to: '/attractions' },
  { label: 'Карта гостя', to: '/guest-card' },
];

export function Header() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [largeType, setLargeType] = useState(() => window.localStorage.getItem('park-large-type') === '1');

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle('large-type', largeType);
  }, [largeType]);

  useLockBodyScroll(menuOpen);
  useEscape(() => setMenuOpen(false), menuOpen);

  const toggleLargeType = () => {
    const next = !largeType;
    setLargeType(next);
    document.documentElement.classList.toggle('large-type', next);
    window.localStorage.setItem('park-large-type', next ? '1' : '0');
  };

  return (
    <>
      <header className="site-header">
        <div className="site-header__inner">
          <NavLink to="/" className="site-header__logo" aria-label="Парк Белинского — на главную">
            <svg className="site-header__logo-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="24" cy="21" r="15" />
              <circle cx="24" cy="21" r="9" />
              <circle cx="24" cy="21" r="2.5" />
              <line x1="24" y1="6" x2="24" y2="36" />
              <line x1="9" y1="21" x2="39" y2="21" />
              <line x1="13.4" y1="10.4" x2="34.6" y2="31.6" />
              <line x1="34.6" y1="10.4" x2="13.4" y2="31.6" />
              <path d="M13 43L24 21L35 43" />
              <line x1="10" y1="43" x2="38" y2="43" />
            </svg>
            <div className="site-header__logo-divider" />
            <div className="site-header__logo-text">Парк Белинского</div>
          </NavLink>

          <nav className="site-header__nav" aria-label="Основная навигация">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `site-header__nav-link${isActive ? ' is-active' : ''}`}
              >
                <span>{item.label}</span>
                {item.hasChevron && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="site-header__actions">
            <div className="site-header__divider" />
            <button
              type="button"
              className="site-header__icon-btn"
              aria-label="Открыть поиск"
              onClick={() => setMenuOpen(true)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>

            <button
              type="button"
              className={`site-header__menu-btn${menuOpen ? ' is-active' : ''}`}
              aria-expanded={menuOpen}
              aria-label="Открыть меню"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span>Меню</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <line x1="4" y1="9" x2="20" y2="9" />
                <line x1="4" y1="15" x2="20" y2="15" />
              </svg>
            </button>

            <button
              type="button"
              className={`site-header__icon-btn site-header__a11y-btn${largeType ? ' is-active' : ''}`}
              aria-label="Версия для слабовидящих"
              aria-pressed={largeType}
              title="Версия для слабовидящих"
              onClick={toggleLargeType}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="6.5" cy="14" r="4" />
                <circle cx="17.5" cy="14" r="4" />
                <path d="M10.5 14h3" />
                <path d="M2.5 14L4 8" />
                <path d="M21.5 14L20 8" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <MegaMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
