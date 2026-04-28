import { NavLink } from 'react-router-dom';

const navigation = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/vehicles', label: 'Vehículos' },
  { to: '/leads', label: 'Leads' },
  { to: '/settings', label: 'Configuración' },
];

export default function Sidebar({ open, onNavigate }) {
  return (
    <aside className={`sidebar ${open ? 'sidebar--open' : ''}`}>
      <div className="sidebar__brand">
        <div className="sidebar__logo">DC</div>
        <div>
          <p className="sidebar__eyebrow">Panel administrativo</p>
          <h1>Demo Concesionaria</h1>
        </div>
      </div>

      <nav className="sidebar__nav">
        {navigation.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}
            onClick={onNavigate}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar__footnote">
        <span className="sidebar__status-dot" />
        <p>API conectada a localhost:4001</p>
      </div>
    </aside>
  );
}
