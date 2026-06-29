import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="text-brand-danger text-9xl font-extrabold">404</h1>
      <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Page Not Found</h2>
      <p className="text-muted-foreground mt-6 text-base leading-7">
        Sorry, we couldn&apos;t find the page you&apos;re looking for.
      </p>
      <div className="mt-10">
        <Link
          href="/dashboard"
          className="bg-brand-primary rounded-md px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          Go Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
