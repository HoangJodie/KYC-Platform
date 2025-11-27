import type { InputHTMLAttributes, PropsWithChildren } from "react";

export default function Checkbox({
  children,
  className = "",
  ...rest
}: PropsWithChildren<InputHTMLAttributes<HTMLInputElement>>) {
  return (
    <label className={`inline-flex items-center gap-2 text-sm ${className}`}>
      <input type="checkbox" {...rest} />
      {children}
    </label>
  );
}

