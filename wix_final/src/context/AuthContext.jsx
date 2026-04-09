// src/context/AuthContext.jsx
// Global authentication state — wraps the entire app.
// Provides: currentUser, loading, signup, login, logout.

import { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import { auth } from "../firebase";

const AuthContext = createContext(null);

// ── Hook ──────────────────────────────────────────────────────────
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

// ── Provider ──────────────────────────────────────────────────────
export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading]         = useState(true); // wait for Firebase init

  /* ── Auth actions ── */
  function signup(email, password, displayName) {
    return createUserWithEmailAndPassword(auth, email, password).then(
      ({ user }) => displayName
        ? updateProfile(user, { displayName }).then(() => user)
        : user
    );
  }

  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  function logout() {
    return signOut(auth);
  }

  /* ── Listen for auth state changes (persists across refresh) ── */
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });
    return unsubscribe; // clean up listener on unmount
  }, []);

  const value = { currentUser, loading, signup, login, logout };

  // Don't render children until Firebase has resolved the initial auth state
  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
