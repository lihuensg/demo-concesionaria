import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { login } from '../api/authApi';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = () => {
  const [email, setEmail] = useState('admin@demo.com');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await login(email, password);
      loginUser(data.user, data.token);
      navigate('/dashboard');
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError('Error al iniciar sesión');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <div className="login-logo">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.4-1.7-1-2.1l-2.4-1.6c-.6-.4-1.4-.6-2.1-.6h-1M5 17H3c-.6 0-1-.4-1-1v-3c0-.9.4-1.7 1-2.1l2.4-1.6C6 8.9 6.8 8.7 7.5 8.7h1"/><path d="M14 17h-4"/><path d="M16 13H8"/><path d="M16 17a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/><path d="M8 17a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/></svg>
          </div>
          <h1>AutoPanel</h1>
          <p>Panel de administración para concesionarias</p>
        </div>
        
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-title">
            <h2>Iniciar sesión</h2>
            <p>Ingresá tus credenciales para acceder al panel.</p>
          </div>
          
          {error && <div className="login-error">{error}</div>}
          
          <div className="form-group">
            <label>Usuario</label>
            <div className="input-with-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="admin@demo.com"/>
            </div>
          </div>
          
          <div className="form-group">
            <label>Contraseña</label>
            <div className="input-with-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="********"/>
            </div>
          </div>
          
          <div className="form-options">
            <label className="checkbox-label">
              <input type="checkbox" />
              <span>Recordarme</span>
            </label>
            <a href="#" className="forgot-link">¿Olvidaste tu contraseña?</a>
          </div>
          
          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? 'Iniciando...' : 'Iniciar sesión'}
          </button>
        </form>
        
        <div className="demo-credentials">
          <p className="demo-title">Credenciales de prueba</p>
          <p>Usuario: <b>admin@demo.com</b></p>
          <p>Contraseña: <b>admin123</b></p>
        </div>
      </div>
      
      <div className="login-footer">
        © 2026 AutoPanel. Todos los derechos reservados.
      </div>
    </div>
  );
};

export default LoginPage;
