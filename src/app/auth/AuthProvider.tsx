"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { AuthSession, readSession, saveSession } from "./session";

type AuthContextValue = {
  session: AuthSession | null;
  ready: boolean;
  updateSession: (session: AuthSession) => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setCurrentSession] = useState<AuthSession | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setCurrentSession(readSession());
    setReady(true);
  }, []);

  const updateSession = useCallback((nextSession: AuthSession) => {
    saveSession(nextSession);
    setCurrentSession(nextSession);
  }, []);

  return (
    <AuthContext.Provider value={{ session, ready, updateSession }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }
  return context;
}
