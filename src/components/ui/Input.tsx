import React, { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = "", id, type = "text", ...props }, ref) => {
    return (
      <div className="flex w-full flex-col gap-1.5">
        {label && (
          <label
            htmlFor={id}
            className="text-muted-foreground text-xs font-semibold tracking-wider uppercase"
          >
            {label}
          </label>
        )}
        <input
          id={id}
          type={type}
          ref={ref}
          className={`border-border bg-card text-foreground placeholder:text-muted-foreground/60 focus:border-brand-primary w-full rounded-md border px-3 py-2 text-sm transition-colors focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${
            error ? "border-brand-danger focus:border-brand-danger" : ""
          } ${className}`}
          {...props}
        />
        {error && <span className="text-brand-danger text-xs">{error}</span>}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
