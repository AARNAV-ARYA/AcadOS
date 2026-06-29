import React from "react";
import Link from "next/link";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="bg-background flex min-h-screen items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        {/* Brand Header */}
        <div className="flex flex-col items-center">
          <Link href="/" className="text-brand-primary text-3xl font-extrabold tracking-tight">
            Acad<span className="text-foreground">OS</span>
          </Link>
          <p className="text-muted-foreground mt-2 text-sm">
            Academic Operating System for Modern Learning
          </p>
        </div>

        {/* Auth Content Card */}
        <div className="border-border bg-card rounded-lg border p-8 shadow-xl">{children}</div>
      </div>
    </div>
  );
}
