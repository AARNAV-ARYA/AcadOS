"use client";

import React, { useEffect } from "react";
import { logger } from "@/lib/logger";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    logger.error(
      `Fatal root layout error captured: ${error.message}`,
      "GlobalRecoverySystem",
      error
    );
  }, [error]);

  return (
    <html lang="en" className="h-full">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#09090B] px-6 text-center font-sans text-[#F4F4F5] antialiased">
        <h1 className="text-4xl font-extrabold tracking-tight text-[#EF4444]">System Crash</h1>
        <p className="mt-4 max-w-md text-sm text-[#A1A1AA]">
          A fatal exception occurred in the root runtime context. Reloading the layout is required.
        </p>
        <button
          onClick={() => reset()}
          className="mt-8 rounded-md bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Recover System
        </button>
      </body>
    </html>
  );
}
