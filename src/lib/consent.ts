export type Consent = "accepted" | "essential";

/**
 * Versioned key: choices saved under the old key were given for "analytics
 * cookies", not click-ID measurement, so they must not be reused.
 */
const STORAGE_KEY = "bccuk_consent_v2";
const LEGACY_KEY = "bccuk_cookie_consent";

/** Ask again after six months. */
const MAX_AGE_MS = 182 * 24 * 60 * 60 * 1000;

const listeners = new Set<() => void>();
/** Fallback for browsers that block localStorage. */
let memoryConsent: Consent | null = null;

export function getConsent(): Consent | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return memoryConsent;
    const { value, savedAt } = JSON.parse(raw) as { value?: unknown; savedAt?: unknown };
    if (typeof savedAt !== "number" || Date.now() - savedAt > MAX_AGE_MS) return null;
    return value === "accepted" || value === "essential" ? value : null;
  } catch {
    return memoryConsent;
  }
}

export function setConsent(value: Consent): void {
  memoryConsent = value;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ value, savedAt: Date.now() }));
    window.localStorage.removeItem(LEGACY_KEY);
  } catch {
    // Storage blocked: the choice lasts until the page is closed.
  }
  listeners.forEach((listener) => listener());
}

export function subscribeToConsent(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener("storage", listener); // changes made in other tabs
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

const OPEN_EVENT = "bccuk:open-cookie-settings";

/** Reopen the cookie settings panel so a choice can be changed or withdrawn. */
export function openCookieSettings(): void {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenCookieSettings(handler: () => void): () => void {
  window.addEventListener(OPEN_EVENT, handler);
  return () => window.removeEventListener(OPEN_EVENT, handler);
}
