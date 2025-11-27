import type { HTMLAttributes, PropsWithChildren } from "react";

export default function Card({ className = "", children, ...rest }: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return (
    <div className={`bg-white p-4 rounded shadow ${className}`} {...rest}>
      {children}
    </div>
  );
}

