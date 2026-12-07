// App shell: top bar, desktop sidebar, mobile bottom nav.
import { NavLink, Link, Outlet } from 'react-router-dom';
import { Icon } from './Icon';
import { useDataStore } from '@/hooks/useDataStore';
import { LanguageSwitcher } from './LanguageSwitcher';

const NAV = [
  { to: '/', icon: 'home', label: 'Главная' },
  { to: '/sections', icon: 'grid', label: 'Разделы' },
  { to: '/plan', icon: 'plan', label: 'План' },
  { to: '/calendar', icon: 'calendar', label: 'Календарь' },
  { to: '/search', icon: 'search', label: 'Поиск' },
  { to: '/bookmarks', icon: 'bookmark', label: 'Закладки' },
  { to: '/notes', icon: 'notes', label: 'Заметки' },
  { to: '/history', icon: 'history', label: 'История' },
  { to: '/settings', icon: 'settings', label: 'Настройки' },
];

const MOBILE = [
  { to: '/', icon: 'home', label: 'Главная' },
  { to: '/sections', icon: 'grid', label: 'Разделы' },
  { to: '/plan', icon: 'plan', label: 'План' },
  { to: '/calendar', icon: 'calendar', label: 'Календарь' },
  { to: '/settings', icon: 'settings', label: 'Настройки' },
];

export function AppLayout() {
  const { data } = useDataStore();
  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" className="brand">
          <span className="brand-logo">E</span>
          <span className="brand-name">ERUDIT</span>
          <span className="brand-tag">Путь к широкому мышлению</span>
        </Link>
        <div className="topbar-actions">
          <LanguageSwitcher />
          <span className="streak-pill">
            <Icon name="flame" size={15} />
            {data.streak}
          </span>
          <Link to="/search" className="icon-btn" aria-label="Поиск">
            <Icon name="search" size={20} />
          </Link>
        </div>
      </header>

      <aside className="sidebar">
        <Link to="/" className="brand">
          <span className="brand-logo">E</span>
          <span className="brand-name">ERUDIT</span>
        </Link>
        {NAV.map((n) => (
          <NavLink
            key={n.to}
            to={n.to}
            end={n.to === '/'}
            className={({ isActive }) =>
              `nav-item${isActive ? ' active' : ''}`
            }
          >
            <Icon name={n.icon} size={20} className="nav-icon" />
            {n.label}
          </NavLink>
        ))}
      </aside>

      <main className="app-main">
        <Outlet />
      </main>

      <nav className="bottom-nav">
        {MOBILE.map((n) => (
          <NavLink
            key={n.to}
            to={n.to}
            end={n.to === '/'}
            className={({ isActive }) =>
              `nav-item${isActive ? ' active' : ''}`
            }
          >
            <Icon name={n.icon} size={22} className="nav-icon" />
            {n.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
