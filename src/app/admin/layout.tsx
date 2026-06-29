import React from "react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="bg-background flex min-h-screen flex-col">
      {/* Top Navbar */}
      <Navbar />

      <div className="flex flex-1 pt-16">
        {/* Left Side Admin Quicklinks */}
        <aside className="border-border bg-card fixed top-16 bottom-0 hidden w-64 border-r p-6 lg:block">
          <div className="space-y-4">
            <h2 className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
              Admin Controls
            </h2>
            <nav className="flex flex-col gap-2">
              <Link
                href="/admin"
                className="bg-brand-primary/10 text-brand-primary flex items-center rounded-md px-3 py-2 text-sm font-medium"
              >
                System Overview
              </Link>
              <Link
                href="/dashboard"
                className="flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-zinc-800"
              >
                Back to App
              </Link>
            </nav>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-6 lg:pl-70">
          <div className="mx-auto max-w-7xl space-y-6">
            {/* Warning Banner */}
            <div className="border-brand-warning/30 bg-brand-warning/10 text-brand-warning rounded-lg border p-4 text-sm">
              <strong>Admin Mode:</strong> You are viewing privileged administrative console logs.
            </div>
            {children}
          </div>
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
