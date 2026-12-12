import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

import { navPrimary, navUtility } from '@/shared/content/site';
import { useEscape, useLockBodyScroll } from '@/shared/lib/useOverlay';
import { MenuIcon, Search } from '@/shared/ui/icons';
import { Logo } from '@/shared/ui/logo';

import { MegaMenu } from './MegaMenu';
import { SearchDialog } from './SearchDialog';

export function Header() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [largeType, setLargeType] = useState(() => window.localStorage.getItem('park-large-type') === '1');

  const isHome = location.pathname === '/';
  const onDark = isHome && !scrolled;
  const solid = !isHome || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('large-type', largeType);
  }, [largeType]);

  useLockBodyScroll(menuOpen || searchOpen);
  useEscape(() => setMenuOpen(false), menuOpen);
  useEscape(() => setSearchOpen(false), searchOpen);

  const toggleLargeType = () => {
    const next = !largeType;
    setLargeType(next);
    document.documentElement.classList.toggle('large-type', next);
    window.localStorage.setItem('park-large-type', next ? '1' : '0');
  };

  const linkTone = onDark
    ? 'text-cream/75 hover:text-cream'
    : 'text-ink/65 hover:text-ink';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid ? 'border-b border-ink/10 bg-cream/92 backdrop-blur-md' : 'border-b border-transparent'
        } ${onDark ? 'text-cream' : 'text-ink'}`}
      >
        <div
          className={`mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-5 transition-all duration-500 sm:px-8 lg:px-10 xl:px-[100px] ${
            solid ? 'py-2.5' : 'py-4 lg:py-5'
          }`}
        >
          <Logo tone={onDark ? 'light' : 'dark'} />

          <div className="flex items-center gap-3 lg:gap-6">
            <nav className="hidden items-center gap-5 xl:flex" aria-label="Основная навигация">
              {navPrimary.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `eyebrow link-underline pb-1 transition-colors ${isActive ? (onDark ? 'text-cream' : 'text-park-red') : linkTone}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <span className={`hidden h-8 w-px xl:block ${onDark ? 'bg-cream/20' : 'bg-ink/15'}`} />

            <div className={`hidden flex-col items-end gap-1 xl:flex ${linkTone}`}>
              <div className="flex items-center gap-4">
                {navUtility.map((link) => (
                  <NavLink key={link.to} to={link.to} className="label link-underline transition-colors">
                    {link.label}
                  </NavLink>
                ))}
                <button
                  type="button"
                  onClick={toggleLargeType}
                  aria-pressed={largeType}
                  className={`label flex items-center gap-1.5 transition-colors ${
                    largeType ? 'text-park-red' : ''
                  }`}
                  title="Увеличить шрифт"
                >
                  <span className={`size-1.5 rounded-full ${largeType ? 'bg-park-red' : 'bg-current opacity-40'}`} />
                  Очки (АА)
                </button>
              </div>
              <div className="flex items-center gap-4">
                <button type="button" onClick={() => setSearchOpen(true)} className="label flex items-center gap-1.5 transition-colors hover:text-park-red">
                  <Search className="size-3" />
                  Поиск
                </button>
                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  className="label flex items-center gap-1.5 transition-colors hover:text-park-red"
                >
                  Меню
                  <MenuIcon className="size-3.5" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Открыть поиск"
              className="grid size-10 place-items-center border border-current/25 transition-colors hover:border-park-red hover:text-park-red xl:hidden"
            >
              <Search className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex h-10 items-center gap-2 border border-current/25 px-3.5 transition-colors hover:border-park-red hover:text-park-red xl:hidden"
            >
              <span className="eyebrow hidden sm:inline">Меню</span>
              <MenuIcon className="size-4" />
            </button>
          </div>
        </div>
      </header>

      <MegaMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
