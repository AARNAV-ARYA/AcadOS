import React from "react";

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function PageContainer({ children, className = "" }: PageContainerProps) {
  return (
    <div className={`mx-auto flex w-full max-w-7xl flex-col gap-6 p-6 md:p-8 ${className}`}>
      {children}
    </div>
  );
}
export default PageContainer;
