import { createJSONStorage, type StateStorage } from "zustand/middleware";

/**
 * SSR/hydration-safe localStorage helpers. Every access is guarded so a
 * disabled/blocked storage never crashes the app.
 */
export function safeGet(key: string): string | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function safeSet(key: string, value: string): void {
  try {
    if (typeof window !== "undefined") window.localStorage.setItem(key, value);
  } catch {
    /* quota exceeded or storage blocked – ignore */
  }
}

export function safeRemove(key: string): void {
  try {
    if (typeof window !== "undefined") window.localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}

export function readJSON<T>(key: string, fallback: T): T {
  const raw = safeGet(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJSON(key: string, value: unknown): void {
  safeSet(key, JSON.stringify(value));
}

/** Debounced storage so high-frequency updates (node dragging) do not thrash localStorage. */
const pending = new Map<string, string>();
let timer: ReturnType<typeof setTimeout> | null = null;

function flush() {
  pending.forEach((value, key) => safeSet(key, value));
  pending.clear();
  timer = null;
}

if (typeof window !== "undefined") {
  window.addEventListener("beforeunload", flush);
}

const debouncedStorage: StateStorage = {
  getItem: (name) => pending.get(name) ?? safeGet(name),
  setItem: (name, value) => {
    pending.set(name, value);
    if (timer) clearTimeout(timer);
    timer = setTimeout(flush, 250);
  },
  removeItem: (name) => {
    pending.delete(name);
    safeRemove(name);
  },
};

export const persistStorage = createJSONStorage(() => debouncedStorage);
