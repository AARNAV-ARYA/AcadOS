import React from "react";
import Link from "next/link";

interface LogoProps {
  className?: string;
}

export function Logo({ className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`text-brand-primary flex items-center gap-1 text-xl font-extrabold tracking-tight ${className}`}
    >
      Acad<span className="text-foreground">OS</span>
    </Link>
  );
}
