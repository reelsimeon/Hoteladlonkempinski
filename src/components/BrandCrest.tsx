export function BrandCrest({ className = 'w-8 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 44"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="square"
      aria-hidden="true"
      className={className}
    >
      <path d="M25 11h14" />
      <path d="M28 11V6l4-3 4 3v5" />
      <path d="M12 16h40" />
      <path d="M8 20h48" />
      <path d="M13 20v18" />
      <path d="M21 20v18" />
      <path d="M28.5 20v18" />
      <path d="M35.5 20v18" />
      <path d="M43 20v18" />
      <path d="M51 20v18" />
      <path d="M6 38h52" />
    </svg>
  );
}
