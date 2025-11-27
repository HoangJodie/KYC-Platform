import type { InputHTMLAttributes } from "react";

export default function Input({ className = "", ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  const base = "w-full border rounded px-3 py-2 focus:outline-none focus:ring bg-white";
  return <input className={`${base} ${className}`} {...rest} />;
}

