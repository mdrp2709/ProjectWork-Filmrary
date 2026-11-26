// components/AuthProvider.jsx
"use client";

import { createContext, useContext, useEffect, useState } from "react";

// Nessun tipo: in JavaScript non servono "type User" e simili.
const AuthContext = createContext(null);
const STORAGE_KEY = "user";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Al caricamento: rilegge l'utente salvato nel browser
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setUser(JSON.parse(saved));
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
    setLoading(false);
  }, []);

  // Da chiamare dopo un login riuscito: salva nel browser e aggiorna la UI
  function setLoggedUser(u) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    setUser(u);
  }

  // Logout: svuota il browser e azzera l'utente
  function logout() {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, setLoggedUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook per leggere l'utente corrente in qualsiasi componente
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth va usato dentro AuthProvider");
  return ctx;
}