"use client";

import React, { useEffect } from "react";
import { ReactQueryProvider } from "@/lib/react-query/provider";
import { useThemeStore } from "@/store/theme.store";

interface RootProviderProps {
  children: React.ReactNode;
}

/**
 * RootProvider wraps the application with all required client-side providers.
 * Currently, it manages React Query contexts and ensures that the Zustand-persisted
 * theme class ('dark' vs 'light') matches the actual HTML element styling.
 */
export function RootProvider({ children }: RootProviderProps) {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
  }, [theme]);

  return <ReactQueryProvider>{children}</ReactQueryProvider>;
}
