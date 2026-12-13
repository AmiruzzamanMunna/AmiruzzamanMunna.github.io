/** "MA" monogram mark, drawn as vector paths (no font needed, sharp at any size). */
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="MA monogram">
      <rect width="48" height="48" rx="12" className="fill-accent" />
      {/* M */}
      <path
        d="M10 33V15.5l7 10 7-10V33"
        fill="none"
        className="stroke-accent-ink"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* A */}
      <path
        d="M27.5 33l5.5-17.5L38.5 33M29.6 27h6.8"
        fill="none"
        className="stroke-accent-ink"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
