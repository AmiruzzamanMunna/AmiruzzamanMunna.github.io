import { ImageResponse } from "next/og";

/** iPhone / iPad home-screen icon, rendered at build time into `out/apple-touch-icon.png`. */
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0f766e" }}>
        <svg width="180" height="180" viewBox="0 0 48 48">
          <rect width="48" height="48" fill="#0f766e" />
          <path d="M10 33V15.5l7 10 7-10V33" fill="none" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M27.5 33l5.5-17.5L38.5 33M29.6 27h6.8" fill="none" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    ),
    { width: 180, height: 180 },
  );
}
