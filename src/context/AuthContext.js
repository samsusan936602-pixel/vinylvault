'use client';
import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import API from '@/lib/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = useCallback(async () => {
    const u = await API.getProfile();
    setUser(u);
    setLoading(false);
  }, []);

  useEffect(() => { loadProfile(); }, [loadProfile]);

  const login = useCallback(async (email, password) => {
    const res = await API.login(email, password);
    if (res.success) setUser(res.user);
    return res;
  }, []);

  const register = useCallback(async (data) => {
    const res = await API.register(data);
    if (res.success) setUser(res.user);
    return res;
  }, []);

  const logout = useCallback(async () => {
    await API.logout();
    setUser(null);
  }, []);

  const isLoggedIn = !!user;

  const requireAuth = useCallback(() => {
    if (!isLoggedIn) {
      window.location.href = '/login?redirect=' + encodeURIComponent(window.location.pathname);
      return false;
    }
    return true;
  }, [isLoggedIn]);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isLoggedIn, requireAuth, loadProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}