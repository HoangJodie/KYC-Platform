type Props = {
  className?: string;
};

export default function UserIcon({ className = "h-5 w-5" }: Props) {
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
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5 19c1.6-3 4-4.8 7-4.8s5.4 1.8 7 4.8" />
    </svg>
  );
}

