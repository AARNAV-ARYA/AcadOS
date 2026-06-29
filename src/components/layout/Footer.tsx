import React from "react";
import Link from "next/link";
import { navigationConfig } from "@/config/navigation";

export function Footer() {
  const links = navigationConfig.footerNav;

  return (
    <footer className="border-border bg-card border-t px-6 py-6">
      <div className="text-muted-foreground mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm md:flex-row">
        <div>
          <p>© 2026 AcadOS. All rights reserved.</p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((link) => {
            const isExternal = link.external;
            return isExternal ? (
              <a
                key={link.title}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors hover:underline"
              >
                {link.title}
              </a>
            ) : (
              <Link
                key={link.title}
                href={link.href}
                className="hover:text-foreground transition-colors hover:underline"
              >
                {link.title}
              </Link>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}
export default Footer;
