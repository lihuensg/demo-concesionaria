import { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Loader from '../components/common/Loader';
import { getErrorMessage, getFieldError } from '../utils/errors';

const initialForm = {
  email: '',
  password: '',
};

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated, loading } = useAuth();
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});

    try {
      await login(form);
      navigate('/dashboard', { replace: true });
    } catch (caughtError) {
      setError(getErrorMessage(caughtError, 'No se pudo iniciar sesión'));
      setFieldErrors(caughtError?.fieldErrors || {});
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="login-screen">
        <Loader label="Preparando acceso" />
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="login-screen">
      <section className="login-card">
        <div className="login-card__hero">
          <p className="sidebar__eyebrow">Demo Concesionaria</p>
          <h1>Gestión comercial moderna para tu concesionaria</h1>
          <p>
            Centralizá vehículos, leads, ventas, notificaciones y configuración en una sola consola de administración.
          </p>

          <div className="login-card__stats">
            <div className="login-card__stat">
              <strong>JWT</strong>
              <span>Acceso seguro con token</span>
            </div>
            <div className="login-card__stat">
              <strong>React + Vite</strong>
              <span>Frontend modular y escalable</span>
            </div>
            <div className="login-card__stat">
              <strong>Prisma API</strong>
              <span>Integración directa con backend</span>
            </div>
            <div className="login-card__stat">
              <strong>Responsive</strong>
              <span>Listo para notebook y mobile</span>
            </div>
          </div>
        </div>

        <div className="login-card__panel">
          <form className="login-form" onSubmit={handleSubmit}>
            <div className="login-form__title">
              <h2>Iniciar sesión</h2>
              <p>Ingresá con tus credenciales para acceder al panel.</p>
            </div>

            {error ? <div className="alert alert--error">{error}</div> : null}

            <Input
              label="Correo electrónico"
              type="email"
              name="email"
              placeholder="admin@demo.com"
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              error={getFieldError({ fieldErrors }, 'email')}
              autoComplete="email"
              required
            />

            <Input
              label="Contraseña"
              type="password"
              name="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
              error={getFieldError({ fieldErrors }, 'password')}
              autoComplete="current-password"
              required
            />

            <Button type="submit" disabled={submitting}>
              {submitting ? 'Ingresando...' : 'Ingresar'}
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}
