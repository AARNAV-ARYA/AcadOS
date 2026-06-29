"use client";

import React from "react";
import { useThemeStore } from "@/store/theme.store";
import { Icons } from "@/design-system";

export function ThemeToggle() {
  const { theme, toggleTheme } = useThemeStore();

  // Choose correct icon from design system icons
  const ToggleIcon = theme === "dark" ? Icons.Sun : Icons.Moon;

  return (
    <button
      onClick={toggleTheme}
      className="border-border bg-card text-foreground flex h-10 w-10 items-center justify-center rounded-lg border transition-colors hover:bg-zinc-800 focus:outline-none"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      <ToggleIcon className="text-foreground h-5 w-5" />
    </button>
  );
}
