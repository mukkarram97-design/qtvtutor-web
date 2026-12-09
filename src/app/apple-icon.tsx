import { ImageResponse } from "next/og";
import { StarMark } from "@/lib/brandImage";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS rounds the corners itself, so the square is full-bleed.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #0c2e25 0%, #1e1240 100%)" }}>
        <StarMark size={150} stroke={3.4} />
      </div>
    ),
    size,
  );
}
