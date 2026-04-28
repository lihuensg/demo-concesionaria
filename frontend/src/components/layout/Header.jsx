import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { notificationsApi } from '../../api/notificationsApi';
import Button from '../common/Button';
import Badge from '../common/Badge';
import Loader from '../common/Loader';
import useAuth from '../../hooks/useAuth';
import { formatDate, formatRelativeTime, getInitials } from '../../utils/formatters';

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22Zm7-6V11a7 7 0 1 0-14 0v5l-2 2v1h18v-1l-2-2Z" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m7 10 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Header({ onMenuToggle }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [notifications, setNotifications] = useState([]);
  const [loadingNotifications, setLoadingNotifications] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const notificationRef = useRef(null);
  const accountRef = useRef(null);

  useEffect(() => {
    let alive = true;

    async function loadNotifications() {
      setLoadingNotifications(true);
      try {
        const latest = await notificationsApi.getLatest();
        if (alive) {
          setNotifications(latest);
        }
      } finally {
        if (alive) {
          setLoadingNotifications(false);
        }
      }
    }

    loadNotifications();

    const intervalId = window.setInterval(loadNotifications, 30000);

    return () => {
      alive = false;
      window.clearInterval(intervalId);
    };
  }, [location.pathname]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setIsNotificationOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setIsAccountOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = useMemo(() => notifications.filter((item) => !item.isRead).length, [notifications]);

  async function handleLogout() {
    await logout();
  }

  return (
    <header className="topbar">
      <div className="topbar__left">
        <button type="button" className="icon-button topbar__menu-button" onClick={onMenuToggle} aria-label="Abrir menú">
          ☰
        </button>
        <div>
          <p className="topbar__eyebrow">Conectado con la API</p>
          <h2>Resumen administrativo</h2>
        </div>
      </div>

      <div className="topbar__actions">
        <div className="topbar__dropdown" ref={notificationRef}>
          <button
            type="button"
            className="icon-button topbar__icon-button"
            onClick={() => {
              setIsNotificationOpen((value) => !value);
              setIsAccountOpen(false);
            }}
            aria-label="Notificaciones"
          >
            <BellIcon />
            {unreadCount > 0 ? <span className="topbar__badge">{unreadCount}</span> : null}
          </button>

          {isNotificationOpen ? (
            <div className="dropdown-panel dropdown-panel--wide">
              <div className="dropdown-panel__header">
                <h3>Notificaciones</h3>
                <Button variant="ghost" size="sm" onClick={() => notificationsApi.getLatest().then(setNotifications)}>
                  Actualizar
                </Button>
              </div>

              {loadingNotifications ? (
                <Loader label="Cargando notificaciones" />
              ) : notifications.length > 0 ? (
                <div className="notification-list">
                  {notifications.map((item) => (
                    <article key={item.id} className={`notification-item ${item.isRead ? '' : 'notification-item--unread'}`}>
                      <div className="notification-item__meta">
                        <strong>{item.title}</strong>
                        {!item.isRead ? <Badge tone="orange">Nueva</Badge> : <Badge tone="neutral">Leída</Badge>}
                      </div>
                      <p>{item.message}</p>
                      <span>
                        {formatRelativeTime(item.createdAt)} · {formatDate(item.createdAt, { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="dropdown-panel__empty">
                  <p>No hay notificaciones recientes.</p>
                </div>
              )}

              <div className="dropdown-panel__footer">
                <Link className="link-button" to="/leads" onClick={() => setIsNotificationOpen(false)}>
                  Ver todos los leads
                </Link>
              </div>
            </div>
          ) : null}
        </div>

        <div className="topbar__dropdown" ref={accountRef}>
          <button
            type="button"
            className="topbar__profile"
            onClick={() => {
              setIsAccountOpen((value) => !value);
              setIsNotificationOpen(false);
            }}
          >
            <span className="topbar__avatar">
              {user?.avatarUrl ? <img src={user.avatarUrl} alt={user.fullName} /> : getInitials(user?.fullName || 'Admin')}
            </span>
            <span className="topbar__profile-copy">
              <strong>{user?.fullName || 'Usuario'}</strong>
              <span>{user?.role || 'ADMIN'}</span>
            </span>
            <ChevronIcon />
          </button>

          {isAccountOpen ? (
            <div className="dropdown-panel dropdown-panel--compact">
              <Link className="dropdown-panel__action" to="/settings" onClick={() => setIsAccountOpen(false)}>
                Configuración
              </Link>
              <button type="button" className="dropdown-panel__action dropdown-panel__action--danger" onClick={handleLogout}>
                Cerrar sesión
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
