import React from "react";
import { Icons } from "@/design-system";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function LoadingSpinner({ size = "md", className = "" }: LoadingSpinnerProps) {
  const sizes = {
    sm: "h-4 w-4",
    md: "h-8 w-8",
    lg: "h-12 w-12",
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <Icons.Spinner className={`text-brand-primary animate-spin ${sizes[size]}`} />
    </div>
  );
}
export default LoadingSpinner;
