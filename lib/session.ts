// Fake localStorage-backed session for the UI-only prototype.
// No real authentication — a flag in localStorage is the whole "session".

const SESSION_KEY = "aza_session";

export function login() {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({ user: "Б. Болормаа", loggedInAt: Date.now() })
  );
}

export function logout() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SESSION_KEY);
}

export function hasSession(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(SESSION_KEY) !== null;
}
