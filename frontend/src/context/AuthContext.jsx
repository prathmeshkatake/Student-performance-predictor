import React, { createContext, useContext, useMemo, useState } from 'react';

const USERS_KEY = 'edupulse_demo_users_v1';
const SESSION_KEY = 'edupulse_demo_session_v1';

const AuthContext = createContext(null);

function readUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    // Ignore storage errors in private browsing
  }
}

function readSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveSession(user) {
  try {
    if (user) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function isValidEightDigitPassword(value) {
  return /^\d{8}$/.test(String(value || ''));
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readSession());

  const createAccount = ({ name, email, password, role = 'Student' }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const cleanName = name.trim();

    if (!cleanName || cleanName.length < 2) {
      return { ok: false, error: 'Please enter your full name (at least 2 characters).' };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    if (!isValidEightDigitPassword(password)) {
      return { ok: false, error: 'Password must be exactly 8 numeric digits (0–9).' };
    }

    const users = readUsers();
    if (users.some((u) => u.email === normalizedEmail)) {
      return { ok: false, error: 'An account with this email already exists. Try signing in.' };
    }

    const newUser = {
      id: `USR-${Date.now().toString(36).toUpperCase().slice(-5)}`,
      name: cleanName,
      email: normalizedEmail,
      role,
      // Local demo only — real auth hashing belongs on backend/
      pin: String(password),
      createdAt: new Date().toISOString(),
    };

    saveUsers([...users, newUser]);

    const publicProfile = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
    };
    setUser(publicProfile);
    saveSession(publicProfile);
    return { ok: true, user: publicProfile };
  };

  const signIn = ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    if (!isValidEightDigitPassword(password)) {
      return { ok: false, error: 'Password must be exactly 8 numeric digits (0–9).' };
    }

    const users = readUsers();
    const match = users.find((u) => u.email === normalizedEmail && u.pin === String(password));

    if (!match) {
      return {
        ok: false,
        error: 'No matching account found. Check your email & 8-digit password, or create an account.',
      };
    }

    const publicProfile = {
      id: match.id,
      name: match.name,
      email: match.email,
      role: match.role,
    };
    setUser(publicProfile);
    saveSession(publicProfile);
    return { ok: true, user: publicProfile };
  };

  const signOut = () => {
    setUser(null);
    saveSession(null);
  };

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), signIn, createAccount, signOut }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside <AuthProvider>');
  }
  return ctx;
}
