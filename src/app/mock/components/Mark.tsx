/** The "LA" mark from src/app/icon.svg on a solid cobalt tile. Step 3b redraws the letterforms. */
export const Mark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 64 64" width={28} height={28} className={className} aria-hidden="true" focusable="false">
    <rect width="64" height="64" rx="14" fill="var(--brand)" />
    <path
      d="M9.83 16v32h12M54 48L44 16L34 48M37.6 40.5h12.8"
      fill="none"
      stroke="#fff"
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
