import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { loginUser, registerUser, updateUser } from "../services/authService";

const AuthContext = createContext(null);
const SESSION_KEY = "devtrack_session";
const safeUser = (user) => {
  if (!user) return null;
  const { password, ...publicUser } = user;
  return publicUser;
};

function readSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readSession());
  const [loading] = useState(false);

  const persist = useCallback((nextUser, remember = true) => {
    const clean = safeUser(nextUser);
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    if (clean) (remember ? localStorage : sessionStorage).setItem(SESSION_KEY, JSON.stringify(clean));
    setUser(clean);
    if (clean) localStorage.setItem("devtrack_current_user", JSON.stringify(clean));
    else localStorage.removeItem("devtrack_current_user");
  }, []);

  const login = useCallback(async (credentials, remember = true) => {
    const found = await loginUser(credentials);
    persist(found, remember);
    return safeUser(found);
  }, [persist]);

  const register = useCallback(async (details) => {
    const created = await registerUser(details);
    persist(created, true);
    return safeUser(created);
  }, [persist]);

  const logout = useCallback(() => {
    persist(null);
    localStorage.removeItem("devtrack_preferences");
  }, [persist]);

  const refreshUser = useCallback(async (changes) => {
    if (!user?.id) throw new Error("You must be logged in.");
    const updated = await updateUser(user.id, changes);
    persist(updated, Boolean(localStorage.getItem(SESSION_KEY)));
    return safeUser(updated);
  }, [persist, user]);

  const value = useMemo(() => ({ user, loading, isAuthenticated: Boolean(user), login, register, logout, refreshUser }), [user, loading, login, register, logout, refreshUser]);
  useEffect(() => { if (user) localStorage.setItem("devtrack_current_user", JSON.stringify(user)); }, [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
