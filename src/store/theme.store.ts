"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { APP_KEYS } from "@/config/constants";

export type Theme = "light" | "dark";

interface ThemeState {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "dark", // Default to Dark Mode
      toggleTheme: () =>
        set((state) => {
          const nextTheme = state.theme === "dark" ? "light" : "dark";
          // Update html tag class list
          if (typeof document !== "undefined") {
            const root = document.documentElement;
            if (nextTheme === "dark") {
              root.classList.add("dark");
              root.classList.remove("light");
            } else {
              root.classList.add("light");
              root.classList.remove("dark");
            }
          }
          return { theme: nextTheme };
        }),
      setTheme: (theme) =>
        set(() => {
          if (typeof document !== "undefined") {
            const root = document.documentElement;
            if (theme === "dark") {
              root.classList.add("dark");
              root.classList.remove("light");
            } else {
              root.classList.add("light");
              root.classList.remove("dark");
            }
          }
          return { theme };
        }),
    }),
    {
      name: APP_KEYS.THEME_STORAGE_KEY,
    }
  )
);
