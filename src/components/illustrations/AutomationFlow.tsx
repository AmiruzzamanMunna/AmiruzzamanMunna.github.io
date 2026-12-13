/**
 * Hero illustration: a business process moving through Zoho and connected systems.
 * Hand-drawn SVG — themed through Tailwind colour classes, so it works in light and dark.
 */

type Glyph = "person" | "bolt" | "doc" | "sync" | "bell";

function Icon({ glyph, warm = false }: { glyph: Glyph; warm?: boolean }) {
  const box = warm ? "fill-warm-soft" : "fill-accent-soft";
  const ink = warm ? "stroke-warm" : "stroke-accent";
  const solid = warm ? "fill-warm" : "fill-accent";
  const common = { fill: "none", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <g transform="translate(12 14)">
      <rect width="32" height="32" rx="9" className={box} />
      {glyph === "person" && (
        <>
          <circle cx="16" cy="12" r="4" className={ink} {...common} />
          <path d="M8.5 24.5a7.5 6.5 0 0 1 15 0" className={ink} {...common} />
        </>
      )}
      {glyph === "bolt" && <path d="M18 6.5 10.5 18H16l-2 7.5L21.5 14H16z" className={solid} />}
      {glyph === "doc" && (
        <>
          <rect x="10" y="7" width="12" height="18" rx="2.5" className={ink} {...common} />
          <path d="M13.5 12.5h5M13.5 16h5M13.5 19.5h3" className={ink} {...common} />
        </>
      )}
      {glyph === "sync" && (
        <>
          <path d="M9 12.5h13.5M19.5 9.5l3 3-3 3" className={ink} {...common} />
          <path d="M23 19.5H9.5M12.5 16.5l-3 3 3 3" className={ink} {...common} />
        </>
      )}
      {glyph === "bell" && (
        <>
          <path d="M10 21h12l-1.6-2.2V14a4.4 4.4 0 0 0-8.8 0v4.8z" className={ink} {...common} />
          <path d="M14.3 24a1.9 1.9 0 0 0 3.4 0" className={ink} {...common} />
        </>
      )}
    </g>
  );
}

function Node({ x, y, tag, title, glyph, warm }: { x: number; y: number; tag: string; title: string; glyph: Glyph; warm?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="176" height="60" rx="14" className="fill-surface stroke-line" strokeWidth="1.5" />
      <Icon glyph={glyph} warm={warm} />
      <text x="56" y="26" fontSize="10" fontWeight="600" letterSpacing="1" className="fill-muted">
        {tag}
      </text>
      <text x="56" y="44" fontSize="13" fontWeight="700" className="fill-ink">
        {title}
      </text>
    </g>
  );
}

export function AutomationFlow({ className = "" }: { className?: string }) {
  const line = { fill: "none", strokeWidth: 2, strokeLinecap: "round" as const };
  return (
    <svg
      viewBox="0 0 440 380"
      className={className}
      role="img"
      aria-label="Diagram of an automated workflow: a deal won in Zoho CRM runs a Deluge function, creates an invoice in Zoho Books, syncs data to another app through a REST API and notifies the team."
    >
      {/* connectors (animated dashes show data moving) */}
      <path d="M192 60H248" className="flow-line stroke-accent" {...line} />
      <path d="M336 90V170" className="flow-line stroke-accent" {...line} />
      <path d="M248 200H192" className="flow-line stroke-accent" {...line} />
      <path d="M104 230V305q0 25 25 25h3" className="flow-line stroke-accent" {...line} />

      {/* arrow heads */}
      <path d="M242 54l7 6-7 6" className="stroke-accent" {...line} />
      <path d="M330 164l6 7 6-7" className="stroke-accent" {...line} />
      <path d="M198 194l-7 6 7 6" className="stroke-accent" {...line} />
      <path d="M126 324l7 6-7 6" className="stroke-accent" {...line} />

      <Node x={16} y={30} tag="ZOHO CRM" title="Deal won" glyph="person" />
      <Node x={248} y={30} tag="DELUGE" title="Function runs" glyph="bolt" />
      <Node x={248} y={170} tag="ZOHO BOOKS" title="Invoice created" glyph="doc" />
      <Node x={16} y={170} tag="REST API" title="Data synced" glyph="sync" />
      <Node x={132} y={300} tag="NOTIFICATION" title="Team notified" glyph="bell" warm />
    </svg>
  );
}
