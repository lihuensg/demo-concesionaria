import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="admin-shell">
      <Sidebar open={sidebarOpen} onNavigate={() => setSidebarOpen(false)} />
      <div className="admin-shell__content">
        <Header onMenuToggle={() => setSidebarOpen((value) => !value)} />
        <main className="page-content">
          <Outlet />
        </main>
      </div>
      {sidebarOpen ? <button type="button" className="sidebar-overlay" onClick={() => setSidebarOpen(false)} aria-label="Cerrar menú" /> : null}
    </div>
  );
}
