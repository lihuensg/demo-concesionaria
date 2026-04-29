import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { 
  LayoutDashboard, 
  CarFront, 
  Users, 
  CalendarDays, 
  Settings, 
  Bell, 
  LogOut,
  ChevronDown
} from 'lucide-react';
import './AdminLayout.css';

const AdminLayout = () => {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">
            <CarFront size={20} />
          </div>
          <span className="brand-name">AutoPanel</span>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/dashboard" className={({isActive}) => isActive ? 'nav-item active' : 'nav-item'}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/vehicles" className={({isActive}) => isActive ? 'nav-item active' : 'nav-item'}>
            <CarFront size={20} />
            <span>Vehículos</span>
          </NavLink>
          <NavLink to="/leads" className={({isActive}) => isActive ? 'nav-item active' : 'nav-item'}>
            <Users size={20} />
            <span>Leads</span>
          </NavLink>
          <NavLink to="/test-drives" className={({isActive}) => isActive ? 'nav-item active' : 'nav-item'}>
            <CalendarDays size={20} />
            <span>Test Drives</span>
          </NavLink>
          <NavLink to="/settings" className={({isActive}) => isActive ? 'nav-item active' : 'nav-item'}>
            <Settings size={20} />
            <span>Configuración</span>
          </NavLink>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="top-header">
          <div className="header-title">Panel de Control</div>
          
          <div className="header-actions">
            <button className="notification-btn">
              <Bell size={20} />
              <span className="notification-dot"></span>
            </button>
            
            <div className="user-menu">
              <div className="user-avatar">
                {user?.fullName ? user.fullName.charAt(0).toUpperCase() : 'AD'}
              </div>
              <ChevronDown size={16} className="text-muted" />
              
              {/* Dropdown can go here */}
              <div className="dropdown-menu">
                <button onClick={() => navigate('/settings')}>
                  <Settings size={16} /> Configuración
                </button>
                <button onClick={handleLogout} className="text-danger">
                  <LogOut size={16} /> Cerrar sesión
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="page-container">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
