import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Главная' },
  { to: '/news', label: 'Новости' },
  { to: '/events', label: 'События' },
  { to: '/map', label: 'Карта' },
  { to: '/contacts', label: 'Контакты' },
];

export function Header() {
  return (
    <header className="border-b border-park-100 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 md:flex-row md:items-center md:justify-between md:px-8">
        <NavLink className="text-xl font-bold text-park-900" to="/">
          Городской парк
        </NavLink>
        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Основная навигация">
          {links.map((link) => (
            <NavLink
              key={link.to}
              className={({ isActive }) =>
                isActive ? 'font-medium text-park-700' : 'text-slate-600 hover:text-park-700'
              }
              to={link.to}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
