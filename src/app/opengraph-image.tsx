import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const alt = `${business.name} — ceramics studio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const { accent, bg, ink, inkMuted } = business.brand;

  return new ImageResponse(
    (
      <div
        style={{
          background: bg,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: 64,
          color: ink,
          fontFamily: "sans-serif",
          border: `20px solid ${ink}`,
          position: "relative",
        }}
      >
        {/* Top row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: inkMuted,
            fontFamily: "monospace",
          }}
        >
          <span>EST. 2018 · DETROIT · MI · USA</span>
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span>FIRE 47</span>
            <span style={{ width: 16, height: 16, background: accent, display: "block" }} />
          </span>
        </div>

        {/* Huge bold display */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: "auto",
            color: ink,
            fontWeight: 900,
            letterSpacing: "-0.045em",
            lineHeight: 0.88,
          }}
        >
          <div style={{ display: "flex", fontSize: 140, textTransform: "uppercase" }}>WE MAKE</div>
          <div
            style={{
              display: "flex",
              fontSize: 240,
              textTransform: "uppercase",
              color: accent,
              alignItems: "baseline",
            }}
          >
            <span>PLATES.</span>
          </div>
        </div>

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginTop: 32,
            fontSize: 22,
            color: inkMuted,
            fontFamily: "monospace",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
          }}
        >
          <span>A WOOD-FIRED CERAMICS STUDIO</span>
          <span style={{ color: ink }}>{new URL(business.url).hostname}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
