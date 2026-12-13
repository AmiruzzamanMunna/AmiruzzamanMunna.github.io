/**
 * Project cover illustrations — abstract app screens drawn as SVG.
 * They contain NO real client data or text; every shape is generic.
 * Colours come from Tailwind theme classes, so they follow light/dark mode.
 */

export type CoverKind = "crm" | "widgets" | "commerce" | "school";

const round = { strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** Browser-style window shared by all covers. */
function Frame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <rect width="400" height="240" className="fill-surface-2" />
      <rect x="24" y="28" width="352" height="240" rx="14" className="fill-surface stroke-line" strokeWidth="1.5" />
      <path d="M24 54h352" className="stroke-line" strokeWidth="1.5" />
      <circle cx="42" cy="41" r="3.5" className="fill-line" />
      <circle cx="54" cy="41" r="3.5" className="fill-line" />
      <circle cx="66" cy="41" r="3.5" className="fill-line" />
      <rect x="150" y="36" width="100" height="10" rx="5" className="fill-surface-2" />
      {children}
    </>
  );
}

function Check({ x, y, className = "stroke-accent" }: { x: number; y: number; className?: string }) {
  return <path d={`M${x - 3.5} ${y}l2.5 2.5 4.5-5`} fill="none" strokeWidth="1.8" className={className} {...round} />;
}

/* 1 — CRM pipeline board with an automation chip */
function CrmCover() {
  const cols = [94, 186, 278];
  const cards: [number, number[]][] = [
    [0, [82, 130, 178]],
    [1, [82, 130]],
    [2, [82]],
  ];
  return (
    <Frame>
      <rect x="25" y="55" width="56" height="212" className="fill-bg" />
      {[70, 100, 130, 160].map((y, i) => (
        <rect key={y} x="43" y={y} width="20" height="20" rx="6" className={i === 0 ? "fill-accent" : "fill-line"} />
      ))}
      {cols.map((x) => (
        <g key={x}>
          <rect x={x} y="66" width="40" height="6" rx="3" className="fill-line" />
          <rect x={x + 62} y="64" width="22" height="10" rx="5" className="fill-surface-2" />
        </g>
      ))}
      {cards.map(([c, ys]) =>
        ys.map((y) => {
          const x = cols[c];
          const won = c === 2;
          return (
            <g key={`${c}-${y}`}>
              <rect
                x={x}
                y={y}
                width="84"
                height="40"
                rx="8"
                strokeWidth="1.5"
                className={won ? "fill-accent-soft stroke-accent" : "fill-bg stroke-line"}
              />
              <rect x={x + 10} y={y + 11} width="46" height="5" rx="2.5" className={won ? "fill-accent" : "fill-muted"} opacity={won ? 1 : 0.55} />
              <rect x={x + 10} y={y + 23} width="30" height="5" rx="2.5" className="fill-line" />
              {won ? (
                <>
                  <circle cx={x + 70} cy={y + 26} r="7" className="fill-accent" />
                  <Check x={x + 70} y={y + 26} className="stroke-accent-ink" />
                </>
              ) : (
                <circle cx={x + 70} cy={y + 26} r="6" className="fill-accent-soft" />
              )}
            </g>
          );
        }),
      )}
      {/* moving card */}
      <path d="M270 150c20 0 22-12 34-18" fill="none" strokeWidth="1.8" strokeDasharray="4 4" className="stroke-accent" {...round} />
      <path d="M297 128l8 3.5-4.5 7" fill="none" strokeWidth="1.8" className="stroke-accent" {...round} />
      {/* automation chip */}
      <g transform="translate(250 190)">
        <rect width="116" height="36" rx="10" strokeWidth="1.5" className="fill-surface stroke-accent" />
        <rect x="8" y="7" width="22" height="22" rx="6" className="fill-accent" />
        <path d="M20.5 10.5 15 19h4.5l-1.5 6 5.5-8.5H19z" className="fill-accent-ink" />
        <rect x="38" y="11" width="56" height="5" rx="2.5" className="fill-ink" opacity="0.75" />
        <rect x="38" y="21" width="38" height="5" rx="2.5" className="fill-line" />
      </g>
    </Frame>
  );
}

/* 2 — App screen with a docked custom widget and a code badge */
function WidgetsCover() {
  return (
    <Frame>
      {/* page content */}
      <rect x="42" y="68" width="90" height="8" rx="4" className="fill-ink" opacity="0.75" />
      <rect x="42" y="82" width="140" height="5" rx="2.5" className="fill-line" />
      {[102, 142, 182].map((y) => (
        <g key={y}>
          <rect x="42" y={y} width="44" height="5" rx="2.5" className="fill-muted" opacity="0.5" />
          <rect x="42" y={y + 11} width="180" height="20" rx="6" className="fill-bg stroke-line" strokeWidth="1.5" />
        </g>
      ))}
      {/* docked widget */}
      <rect x="240" y="66" width="124" height="190" rx="12" strokeWidth="1.8" className="fill-bg stroke-accent" />
      <path d="M240 78a12 12 0 0 1 12-12h100a12 12 0 0 1 12 12v12H240z" className="fill-accent" />
      <rect x="252" y="74" width="50" height="6" rx="3" className="fill-accent-ink" opacity="0.9" />
      {[26, 40, 18, 48, 34].map((h, i) => (
        <rect key={i} x={256 + i * 20} y={148 - h} width="12" height={h} rx="3" className={i === 3 ? "fill-accent" : "fill-accent-soft"} />
      ))}
      <path d="M252 152h100" className="stroke-line" strokeWidth="1.5" />
      {[164, 182].map((y, i) => (
        <g key={y}>
          <rect x="254" y={y} width="54" height="5" rx="2.5" className="fill-muted" opacity="0.5" />
          <rect x="326" y={y - 3} width="22" height="12" rx="6" className={i === 0 ? "fill-accent" : "fill-line"} />
          <circle cx={i === 0 ? 342 : 332} cy={y + 3} r="4" className="fill-surface" />
        </g>
      ))}
      <rect x="254" y="204" width="96" height="22" rx="11" className="fill-accent" />
      <rect x="282" y="212.5" width="40" height="5" rx="2.5" className="fill-accent-ink" opacity="0.9" />
      {/* puzzle-piece connector between page and widget */}
      <path d="M226 128h6a5 5 0 1 1 0 10h-6" fill="none" strokeWidth="1.8" className="stroke-accent" {...round} />
      {/* code badge */}
      <g transform="translate(176 196)">
        <rect width="56" height="36" rx="10" className="fill-ink" />
        <path d="M18 12l-6 6 6 6M38 12l6 6-6 6M31 10l-6 16" fill="none" strokeWidth="2" className="stroke-bg" {...round} />
      </g>
    </Frame>
  );
}

/* 3 — Inventory dashboard: KPI tiles, sales bars and a stock list */
function CommerceCover() {
  const bars = [34, 52, 40, 66, 48, 78, 58, 88];
  const stock = ["ok", "ok", "low", "ok"] as const;
  return (
    <Frame>
      {[40, 152, 264].map((x, i) => (
        <g key={x}>
          <rect x={x} y="66" width="100" height="40" rx="9" className="fill-bg stroke-line" strokeWidth="1.5" />
          <rect x={x + 10} y="76" width="36" height="5" rx="2.5" className="fill-muted" opacity="0.5" />
          <rect x={x + 10} y="88" width={[58, 44, 66][i]} height="8" rx="4" className={i === 0 ? "fill-accent" : "fill-ink"} opacity={i === 0 ? 1 : 0.75} />
        </g>
      ))}
      {/* sales chart */}
      <rect x="40" y="118" width="184" height="138" rx="10" className="fill-bg stroke-line" strokeWidth="1.5" />
      {bars.map((h, i) => (
        <rect key={i} x={54 + i * 20} y={232 - h} width="12" height={h} rx="3" className={i === bars.length - 1 ? "fill-accent" : "fill-accent-soft"} />
      ))}
      <path d="M52 232h160" className="stroke-line" strokeWidth="1.5" />
      <path d="M60 182l20-12 20 8 20-20 20 6 20-24 20 10 20-22" fill="none" strokeWidth="2" className="stroke-accent" {...round} />
      {/* stock list */}
      {stock.map((s, i) => {
        const y = 118 + i * 34;
        return (
          <g key={i}>
            <rect x="236" y={y} width="128" height="28" rx="8" className="fill-bg stroke-line" strokeWidth="1.5" />
            <rect x="243" y={y + 6} width="16" height="16" rx="4" className="fill-surface-2" />
            <path d={`M247 ${y + 17}l3-4 3 3 2-2 2 3`} fill="none" strokeWidth="1.3" className="stroke-muted" {...round} />
            <rect x="266" y={y + 8} width="44" height="5" rx="2.5" className="fill-ink" opacity="0.7" />
            <rect x="266" y={y + 17} width="28" height="4" rx="2" className="fill-line" />
            <rect x="320" y={y + 8} width="36" height="12" rx="6" className={s === "low" ? "fill-warm-soft" : "fill-accent-soft"} />
            <circle cx="328" cy={y + 14} r="2.5" className={s === "low" ? "fill-warm" : "fill-accent"} />
            <rect x="334" y={y + 12} width="16" height="4" rx="2" className={s === "low" ? "fill-warm" : "fill-accent"} opacity="0.7" />
          </g>
        );
      })}
    </Frame>
  );
}

/* 4 — School: attendance grid, results card and announcement bar */
function SchoolCover() {
  // p = present, a = absent, - = no class
  const grid = ["ppppp--", "pppap--", "ppppp--", "pp-pp--"];
  return (
    <Frame>
      {Array.from({ length: 7 }).map((_, c) => (
        <rect key={c} x={42 + c * 24 + 4} y="68" width="10" height="5" rx="2.5" className="fill-muted" opacity="0.45" />
      ))}
      {grid.map((row, r) =>
        row.split("").map((v, c) => {
          const x = 42 + c * 24;
          const y = 82 + r * 24;
          const cls = v === "p" ? "fill-accent-soft" : v === "a" ? "fill-warm-soft" : "fill-surface-2";
          return (
            <g key={`${r}-${c}`}>
              <rect x={x} y={y} width="18" height="18" rx="5" className={cls} />
              {v === "p" ? <Check x={x + 9} y={y + 9} /> : null}
              {v === "a" ? <path d={`M${x + 6} ${y + 6}l6 6M${x + 12} ${y + 6}l-6 6`} strokeWidth="1.8" className="stroke-warm" {...round} /> : null}
            </g>
          );
        }),
      )}
      {/* results card */}
      <rect x="222" y="66" width="142" height="112" rx="12" className="fill-bg stroke-line" strokeWidth="1.5" />
      <circle cx="242" cy="86" r="9" className="fill-accent-soft" />
      <path d="M236.5 85.5 242 83l5.5 2.5-5.5 2.5zM239 87v3c2 1.4 4 1.4 6 0v-3" fill="none" strokeWidth="1.4" className="stroke-accent" {...round} />
      <rect x="258" y="80" width="52" height="5" rx="2.5" className="fill-ink" opacity="0.75" />
      <rect x="258" y="90" width="32" height="4" rx="2" className="fill-line" />
      {[92, 74, 84, 60].map((w, i) => (
        <g key={i}>
          <rect x="234" y={110 + i * 15} width="22" height="4" rx="2" className="fill-muted" opacity="0.45" />
          <rect x="262" y={109 + i * 15} width="90" height="6" rx="3" className="fill-surface-2" />
          <rect x="262" y={109 + i * 15} width={w} height="6" rx="3" className={i === 0 ? "fill-accent" : "fill-accent-soft"} />
        </g>
      ))}
      {/* announcement bar */}
      <rect x="40" y="190" width="324" height="40" rx="10" className="fill-accent-soft" />
      <g transform="translate(52 199)">
        <rect width="22" height="22" rx="6" className="fill-accent" />
        <path d="M6 9.5v3h2.5l5 3.5v-10l-5 3.5zM16 9a3 3 0 0 1 0 4" fill="none" strokeWidth="1.5" className="stroke-accent-ink" {...round} />
      </g>
      <rect x="84" y="203" width="120" height="5" rx="2.5" className="fill-accent" />
      <rect x="84" y="213" width="80" height="4" rx="2" className="fill-accent" opacity="0.45" />
      <rect x="300" y="202" width="52" height="16" rx="8" className="fill-surface" />
    </Frame>
  );
}

const covers: Record<CoverKind, () => React.ReactElement> = {
  crm: CrmCover,
  widgets: WidgetsCover,
  commerce: CommerceCover,
  school: SchoolCover,
};

const labels: Record<CoverKind, string> = {
  crm: "Illustration of a CRM sales pipeline board with an automation step",
  widgets: "Illustration of an app screen with a custom widget docked on the side",
  commerce: "Illustration of an inventory dashboard with sales chart and stock list",
  school: "Illustration of a school attendance grid, results card and announcement",
};

export function ProjectCover({ kind, className = "" }: { kind: CoverKind; className?: string }) {
  const Cover = covers[kind];
  return (
    <svg viewBox="0 0 400 240" className={className} role="img" aria-label={labels[kind]} preserveAspectRatio="xMidYMid slice">
      <Cover />
    </svg>
  );
}
