import React from "react";

interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const Grid = React.forwardRef<HTMLDivElement, GridProps>(({ className = "", ...props }, ref) => (
  <div ref={ref} className={`grid ${className}`} {...props} />
));

Grid.displayName = "Grid";
