export type AccountRole = "user" | "admin";

export type AuthSession = {
  userId: number;
  name: string;
  email: string;
  role: AccountRole;
  money?: string;
};

const SESSION_KEY = "auth_session";

export function readSession(): AuthSession | null {
  if (typeof window === "undefined") return null;

  const storedSession = window.localStorage.getItem(SESSION_KEY);
  if (!storedSession) return null;

  try {
    const session: AuthSession = JSON.parse(storedSession);
    if (session.role === "user" || session.role === "admin") return session;
  } catch {
    window.localStorage.removeItem(SESSION_KEY);
  }

  return null;
}

export function saveSession(session: AuthSession): void {
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}
