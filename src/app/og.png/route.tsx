import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { hero, site } from "@/content/site";

/** Your photo as a data URL (read at build time), or null to use the monogram. */
function photoDataUrl(): string | null {
  if (!site.photo) return null;
  const file = readFileSync(join(process.cwd(), "public", site.photo.avatar));
  return `data:image/jpeg;base64,${file.toString("base64")}`;
}

/**
 * Social-share preview image (LinkedIn, WhatsApp, Facebook, X).
 * Rendered once at build time into `out/og.png` — a real .png file, so GitHub Pages
 * serves it with the correct image/png type.
 */
export const dynamic = "force-static";

export function GET() {
  const photo = photoDataUrl();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0a0f15",
          backgroundImage: "radial-gradient(circle at 85% 15%, rgba(45,212,191,0.22), transparent 45%)",
          color: "#e7edf3",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
            <img src={photo} width={112} height={112} style={{ borderRadius: 999, border: "4px solid #2dd4bf", background: "#ffffff" }} />
          ) : (
            <svg width="96" height="96" viewBox="0 0 32 32">
              <rect width="32" height="32" rx="8" fill="#2dd4bf" />
              <path
                d="M4.6 23.4V9.2l4.6 6.6 4.6-6.6v14.2M17.4 23.4l4.9-14.2 4.9 14.2M19.2 18.6h6.2"
                fill="none"
                stroke="#062521"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 40, fontWeight: 700 }}>{site.name}</div>
            <div style={{ fontSize: 28, color: "#2dd4bf", marginTop: 6 }}>{site.role}</div>
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 54, fontWeight: 700, lineHeight: 1.15, maxWidth: 1000 }}>{hero.headline}</div>

        <div style={{ display: "flex", gap: 14 }}>
          {hero.trust.map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                border: "2px solid #222d3a",
                background: "#111821",
                fontSize: 24,
                color: "#9aa8b8",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
