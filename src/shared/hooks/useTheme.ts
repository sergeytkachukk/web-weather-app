import { useSyncExternalStore } from "react";

export type ThemePreference = "light" | "dark" | "system";

const STORAGE_KEY = "theme";
const media = window.matchMedia("(prefers-color-scheme: dark)");
const listeners = new Set<() => void>();

const readPreference = (): ThemePreference => {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === "light" || saved === "dark" ? saved : "system";
};

let preference = readPreference();

const apply = () => {
  const dark =
    preference === "dark" || (preference === "system" && media.matches);
  document.documentElement.classList.toggle("dark", dark);
};

const emit = () => listeners.forEach((l) => l());

media.addEventListener("change", () => {
  if (preference === "system") apply();
});

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const setTheme = (next: ThemePreference) => {
  preference = next;
  if (next === "system") localStorage.removeItem(STORAGE_KEY);
  else localStorage.setItem(STORAGE_KEY, next);
  apply();
  emit();
};

export const useTheme = () =>
  [useSyncExternalStore(subscribe, () => preference), setTheme] as const;
