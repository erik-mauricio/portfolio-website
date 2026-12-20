"use client";
import { createContext, useContext, useEffect, useSyncExternalStore } from "react";

type Theme = "dusk" | "ink";
const THEME_KEY = "theme";

const isTheme = (value: string | null): value is Theme =>
  value === "dusk" || value === "ink";

const getThemeSnapshot = (): Theme => {
  if (typeof window === "undefined") return "dusk";
  const stored = window.localStorage.getItem(THEME_KEY);
  return isTheme(stored) ? stored : "dusk";
};

const subscribe = (callback: () => void) => {
  if (typeof window === "undefined") return () => {};

  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_KEY) callback();
  };
  const onThemeChange = () => callback();

  window.addEventListener("storage", onStorage);
  window.addEventListener("theme-change", onThemeChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("theme-change", onThemeChange);
  };
};

const ThemeContext = createContext<{ theme: Theme; toggleTheme: () => void }>({
  theme: "dusk",
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore<Theme>(subscribe, getThemeSnapshot, () => "dusk");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    if (typeof window === "undefined") return;

    const nextTheme: Theme = theme === "dusk" ? "ink" : "dusk";
    window.localStorage.setItem(THEME_KEY, nextTheme);
    window.dispatchEvent(new Event("theme-change"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
