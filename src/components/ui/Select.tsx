import type { SelectHTMLAttributes } from "react";

export default function Select({ className = "", children, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) {
  const base = "w-full border rounded px-2 py-2 bg-white";
  return (
    <select className={`${base} ${className}`} {...rest}>
      {children}
    </select>
  );
}

