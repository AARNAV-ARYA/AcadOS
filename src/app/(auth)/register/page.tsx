import React from "react";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="space-y-4">
      <h2 className="text-center text-2xl font-bold tracking-tight">Create your account</h2>
      <p className="text-muted-foreground text-center text-sm">
        Or{" "}
        <Link href="/login" className="text-brand-primary font-medium hover:underline">
          sign in if you already have one
        </Link>
      </p>
      <div className="mt-8 space-y-4">
        {/* Placeholder form elements */}
        <p className="text-muted-foreground text-center text-xs">
          Auth registration features will be connected in future sprints.
        </p>
        <Link
          href="/dashboard"
          className="bg-brand-primary flex w-full justify-center rounded-md px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          Mock Register (Enter App)
        </Link>
      </div>
    </div>
  );
}
