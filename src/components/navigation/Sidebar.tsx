"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUiStore } from "@/store/ui.store";
import { navigationConfig } from "@/config/navigation";
import { Icons } from "@/design-system";

export function Sidebar() {
  const pathname = usePathname();
  const isSidebarOpen = useUiStore((state) => state.isSidebarOpen);
  const links = navigationConfig.sidebarNav;

  return (
    <aside
      className={`border-border bg-card fixed top-16 bottom-0 z-40 flex flex-col border-r transition-all duration-200 ${
        isSidebarOpen ? "w-64 translate-x-0" : "w-16 -translate-x-full lg:w-16 lg:translate-x-0"
      }`}
    >
      <nav className="flex-1 space-y-1 p-3">
        {links.map((link) => {
          const isActive = pathname === link.href;

          // Get dynamic icon from Design System
          const IconComponent = link.icon ? Icons[link.icon] : Icons.Info;

          return (
            <Link
              key={link.title}
              href={link.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                isActive
                  ? "bg-brand-primary/10 text-brand-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-zinc-800"
              }`}
              title={link.title}
            >
              <IconComponent
                className={`h-5 w-5 shrink-0 ${isActive ? "text-brand-primary" : ""}`}
              />

              {/* Hide text when sidebar is closed */}
              <span
                className={`transition-opacity duration-200 ${
                  isSidebarOpen ? "block opacity-100" : "hidden opacity-0 lg:hidden"
                }`}
              >
                {link.title}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Sidebar Footer links */}
      <div className="border-border border-t p-3">
        <Link
          href="/settings"
          className="text-muted-foreground hover:text-foreground flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-zinc-800"
        >
          <Icons.Settings className="h-5 w-5" />
          <span className={`${isSidebarOpen ? "block" : "hidden"}`}>Settings</span>
        </Link>
      </div>
    </aside>
  );
}
export default Sidebar;
