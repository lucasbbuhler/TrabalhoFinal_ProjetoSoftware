import { createContext, useContext, useMemo, useState, useEffect } from 'react';
import { apiPost } from '../api/client';

const AuthCtx = createContext(null);

function decodeJwtPayload(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(atob(base64).split('').map(c => {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(json);
  } catch {
    return {};
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '');
  const [claims, setClaims] = useState(() => token ? decodeJwtPayload(token) : {});

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      setClaims(decodeJwtPayload(token));
    } else {
      localStorage.removeItem('token');
      setClaims({});
    }
  }, [token]);

  async function login(email, password) {
    const { token: t } = await apiPost('/auth/login', { email, password });
    setToken(t);
  }

  function logout() { setToken(''); }

  const value = useMemo(() => ({
    token,
    role: claims?.role || 'MEMBER',
    userId: claims?.sub || claims?.id,
    isAuthenticated: !!token,
    isAdmin: (claims?.role === 'ADMIN'),
    login,
    logout,
  }), [token, claims]);

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function useAuth() {
  return useContext(AuthCtx);
}
