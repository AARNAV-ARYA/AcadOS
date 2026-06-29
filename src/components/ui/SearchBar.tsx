import React from "react";
import { Icons } from "@/design-system";

interface SearchBarProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onSearch?: (value: string) => void;
}

export function SearchBar({
  onSearch,
  className = "",
  placeholder = "Search...",
  ...props
}: SearchBarProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onSearch) {
      onSearch(e.target.value);
    }
  };

  return (
    <div className={`relative w-full ${className}`}>
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
        <Icons.Search className="text-muted-foreground h-4 w-4" />
      </div>
      <input
        type="search"
        onChange={handleChange}
        placeholder={placeholder}
        className="border-border bg-card text-foreground placeholder:text-muted-foreground/60 focus:border-brand-primary w-full rounded-md border py-2 pr-4 pl-10 text-sm transition-colors focus:outline-none"
        {...props}
      />
    </div>
  );
}
export default SearchBar;
