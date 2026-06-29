"use client";

import React, { useEffect } from "react";
import { logger } from "@/lib/logger";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    logger.error(`Unhandled route exception caught: ${error.message}`, "RootErrorBoundary", error);
  }, [error]);

  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="text-brand-danger text-4xl font-extrabold tracking-tight sm:text-5xl">
        Something went wrong!
      </h1>
      <p className="text-muted-foreground mt-6 max-w-md text-base leading-7">
        An unexpected error occurred during execution. The telemetry system has cataloged this
        event.
      </p>
      <div className="mt-10 flex items-center justify-center gap-x-6">
        <button
          onClick={() => reset()}
          className="bg-brand-primary rounded-md px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          Try Again
        </button>
        <a
          href="/dashboard"
          className="border-border rounded-md border px-4 py-2.5 text-sm font-semibold hover:bg-zinc-800"
        >
          Dashboard
        </a>
      </div>
    </div>
  );
}
