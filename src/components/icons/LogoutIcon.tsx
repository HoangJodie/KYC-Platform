type Props = {
  className?: string;
};

export default function LogoutIcon({ className = "h-5 w-5" }: Props) {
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
      <path d="M14 6H7a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h7" />
      <path d="M13 12h6.5" />
      <path d="M16 9.5 19.5 12 16 14.5" />
    </svg>
  );
}

