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
          flexDirection: "row",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: "44%",
            background: ink,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: bg,
            fontWeight: 900,
            fontSize: 320,
            letterSpacing: "-0.06em",
            position: "relative",
          }}
        >
          K
          <div
            style={{
              position: "absolute",
              bottom: 48,
              right: 48,
              width: 48,
              height: 48,
              background: accent,
            }}
          />
        </div>
        <div
          style={{
            width: "56%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: 56,
            color: ink,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: accent,
              marginBottom: 24,
              fontFamily: "monospace",
            }}
          >
            EST. 2018 · DETROIT · MI
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontWeight: 900,
              fontSize: 96,
              lineHeight: 0.88,
              letterSpacing: "-0.045em",
              textTransform: "uppercase",
              color: ink,
              marginBottom: 32,
            }}
          >
            <span>We make</span>
            <span style={{ color: accent }}>plates.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              color: inkMuted,
              fontFamily: "monospace",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            {new URL(business.url).hostname}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
