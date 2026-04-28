import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../api/authApi';
import { clearStoredToken, getStoredToken, setStoredToken } from '../api/apiClient';

const USER_KEY = 'demo-concesionaria.user';

const AuthContext = createContext(null);

function readStoredUser() {
  try {
    const value = localStorage.getItem(USER_KEY);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => readStoredUser());
  const [token, setToken] = useState(() => getStoredToken());
  const [loading, setLoading] = useState(Boolean(getStoredToken()));

  useEffect(() => {
    let alive = true;

    async function bootstrap() {
      const storedToken = getStoredToken();

      if (!storedToken) {
        setLoading(false);
        return;
      }

      try {
        const currentUser = await authApi.me();

        if (!alive) return;

        setUser(currentUser);
        setToken(storedToken);
        localStorage.setItem(USER_KEY, JSON.stringify(currentUser));
      } catch {
        if (!alive) return;

        clearStoredToken();
        localStorage.removeItem(USER_KEY);
        setUser(null);
        setToken(null);
      } finally {
        if (alive) {
          setLoading(false);
        }
      }
    }

    bootstrap();

    return () => {
      alive = false;
    };
  }, []);

  async function login(credentials) {
    const result = await authApi.login(credentials);

    setStoredToken(result.token);
    localStorage.setItem(USER_KEY, JSON.stringify(result.user));
    setToken(result.token);
    setUser(result.user);

    return result;
  }

  async function logout() {
    try {
      await authApi.logout();
    } catch {
      // El cierre local debe continuar aunque el backend no responda.
    }

    clearStoredToken();
    localStorage.removeItem(USER_KEY);
    setUser(null);
    setToken(null);
    navigate('/login', { replace: true });
  }

  function updateUser(nextUser) {
    setUser(nextUser);

    if (nextUser) {
      localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    }
  }

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthenticated: Boolean(token && user),
      login,
      logout,
      updateUser,
      setLoading,
    }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuthContext must be used inside AuthProvider');
  }

  return context;
}
