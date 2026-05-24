import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
          fontSize: 17,
          letterSpacing: "-0.04em",
          position: "relative",
        }}
      >
        K
        <div
          style={{
            position: "absolute",
            right: 4,
            bottom: 4,
            width: 6,
            height: 6,
            background: accent,
          }}
        />
      </div>
    ),
    { ...size }
  );
}
