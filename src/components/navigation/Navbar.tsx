"use client";

import React from "react";
import { Logo } from "@/components/common/Logo";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { SearchBar } from "@/components/ui/SearchBar";
import { useUiStore } from "@/store/ui.store";
import { Icons } from "@/design-system";
import Link from "next/link";

export function Navbar() {
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);

  return (
    <header className="border-border bg-card/80 fixed top-0 z-50 flex h-16 w-full items-center justify-between border-b px-6 backdrop-blur-md">
      <div className="flex items-center gap-4">
        {/* Toggle Sidebar Button */}
        <button
          onClick={toggleSidebar}
          className="border-border text-foreground flex h-9 w-9 items-center justify-center rounded-lg border hover:bg-zinc-800 focus:outline-none"
          aria-label="Toggle Sidebar"
        >
          <Icons.Menu className="h-5 w-5" />
        </button>

        {/* Brand Logo */}
        <Logo />
      </div>

      {/* Global Search Bar (Hidden on Mobile) */}
      <div className="hidden max-w-md flex-1 px-12 md:block">
        <SearchBar placeholder="Search subjects, resources..." />
      </div>

      {/* Action Utilities */}
      <div className="flex items-center gap-4">
        {/* Theme Switching Button */}
        <ThemeToggle />

        {/* Notification Bell (Mock) */}
        <button className="text-foreground flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:bg-zinc-800">
          <Icons.Notification className="h-5 w-5" />
        </button>

        {/* User Account Circle (Mock link to Profile) */}
        <Link
          href="/profile"
          className="border-border bg-card text-foreground flex h-10 w-10 items-center justify-center rounded-lg border transition-colors hover:bg-zinc-800"
          aria-label="User Profile"
        >
          <Icons.Profile className="h-5 w-5" />
        </Link>
      </div>
    </header>
  );
}
export default Navbar;
