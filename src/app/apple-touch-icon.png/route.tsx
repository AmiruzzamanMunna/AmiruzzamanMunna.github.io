import { ImageResponse } from "next/og";

/**
 * iPhone / iPad home-screen icon, rendered at build time into `out/apple-touch-icon.png`.
 * Full-bleed square: iOS rounds the corners itself.
 */
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage: "linear-gradient(135deg, #14b8a6, #0f5f58)",
        }}
      >
        <svg width="150" height="150" viewBox="0 0 32 32">
          <path
            d="M4.6 23.4V9.2l4.6 6.6 4.6-6.6v14.2M17.4 23.4l4.9-14.2 4.9 14.2M19.2 18.6h6.2"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    { width: 180, height: 180 },
  );
}
