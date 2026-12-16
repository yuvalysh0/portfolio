import React from "react";

interface ChipProps {
  children: React.ReactNode;
  color?: string;
  className?: string;
}

const Chip = ({ children, color = "bg-white", className = "" }: ChipProps) => (
  <span
    className={`inline-flex items-center rounded-full border-2 border-ink px-3 py-1.5 font-mono text-[13px] font-medium text-ink ${color} ${className}`}
  >
    {children}
  </span>
);

export default Chip;
