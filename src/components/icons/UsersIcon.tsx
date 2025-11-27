type Props = {
  className?: string;
};

export default function UsersIcon({ className = "h-5 w-5" }: Props) {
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
      <circle cx="9" cy="9" r="2.7" />
      <path d="M4 19c0-2.4 2.2-4.3 5-4.3" />
      <circle cx="17" cy="9.5" r="2.2" />
      <path d="M14 14.7c2.5.1 4.5 1.7 4.5 4.3" />
    </svg>
  );
}

