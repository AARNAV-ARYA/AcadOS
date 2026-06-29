import React from "react";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="space-y-4">
      <h2 className="text-center text-2xl font-bold tracking-tight">Sign in to your account</h2>
      <p className="text-muted-foreground text-center text-sm">
        Or{" "}
        <Link href="/register" className="text-brand-primary font-medium hover:underline">
          register for a new account
        </Link>
      </p>
      <div className="mt-8 space-y-4">
        {/* Placeholder form elements */}
        <p className="text-muted-foreground text-center text-xs">
          Auth features will be connected in future sprints.
        </p>
        <Link
          href="/dashboard"
          className="bg-brand-primary flex w-full justify-center rounded-md px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          Mock Login (Enter App)
        </Link>
      </div>
    </div>
  );
}
