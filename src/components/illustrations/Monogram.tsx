/** "MA" monogram mark, drawn as vector paths on a 32px grid (bold enough to stay sharp when small). */
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} role="img" aria-label="MA monogram">
      <rect width="32" height="32" rx="8" className="fill-accent" />
      <path
        d="M4.6 23.4V9.2l4.6 6.6 4.6-6.6v14.2M17.4 23.4l4.9-14.2 4.9 14.2M19.2 18.6h6.2"
        fill="none"
        className="stroke-accent-ink"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
