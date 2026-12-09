import { useSyncExternalStore } from "react";

/**
 * A tiny persisted preference store (localStorage + useSyncExternalStore),
 * shared by every component that reads it without needing a context.
 */
export const createPreference = <T extends string>(
  key: string,
  allowed: readonly T[],
  fallback: T
) => {
  const read = (): T => {
    const saved = localStorage.getItem(key) as T | null;
    return saved && allowed.includes(saved) ? saved : fallback;
  };

  let value = read();
  const listeners = new Set<() => void>();

  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };

  const set = (next: T) => {
    value = next;
    localStorage.setItem(key, next);
    listeners.forEach((l) => l());
  };

  return () => [useSyncExternalStore(subscribe, () => value), set] as const;
};
