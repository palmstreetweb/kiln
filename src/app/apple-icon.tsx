import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const { accent, ink, bg } = business.brand;
  return new ImageResponse(
    (
      <div
        style={{
          background: bg,
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: ink,
          fontFamily: "sans-serif",
          fontWeight: 900,
          fontSize: 120,
          letterSpacing: "-0.05em",
          position: "relative",
          border: `8px solid ${ink}`,
        }}
      >
        K
        <div
          style={{
            position: "absolute",
            right: 26,
            bottom: 26,
            width: 28,
            height: 28,
            background: accent,
          }}
        />
      </div>
    ),
    { ...size }
  );
}
