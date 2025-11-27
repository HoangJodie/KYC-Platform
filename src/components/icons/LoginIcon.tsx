type Props = {
  className?: string;
};

export default function LoginIcon({ className = "h-5 w-5" }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 6h7a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-7" />
      <path d="M11 12H4.5" />
      <path d="M8 9.5 4.5 12 8 14.5" />
    </svg>
  );
}

