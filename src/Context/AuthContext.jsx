import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const CSRF_KEY = 'srm_admin_csrf';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [csrfToken, setCsrfToken] = useState(() => sessionStorage.getItem(CSRF_KEY) || '');

  useEffect(() => {
    let active = true;
    localStorage.removeItem('srm_admin_token');
    localStorage.removeItem('srm_admin_user');
    fetch(`${API_URL}/api/auth/me`, { credentials: 'include' })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error(data.message || 'Session expired');
        if (active) {
          setUser(data.user);
          setCsrfToken(data.csrfToken);
          sessionStorage.setItem(CSRF_KEY, data.csrfToken);
        }
      })
      .catch(() => {
        if (active) {
          setUser(null);
          setCsrfToken('');
          sessionStorage.removeItem(CSRF_KEY);
        }
      })
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/signin`, {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Login failed');
      setUser(data.user);
      setCsrfToken(data.csrfToken);
      sessionStorage.setItem(CSRF_KEY, data.csrfToken);
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await fetch(`${API_URL}/api/auth/logout`, {
        method: 'POST', credentials: 'include',
        headers: { 'X-CSRF-Token': csrfToken },
      });
    } catch {
      // Clear local admin state even if the server cannot be reached.
    } finally {
      setUser(null);
      setCsrfToken('');
      sessionStorage.removeItem(CSRF_KEY);
    }
  };

  const value = { user, isAuthenticated: !!user, loading, login, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
