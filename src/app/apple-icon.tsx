import { ImageResponse } from "next/og";
import { BrandMarkIcon } from "@/lib/brandImage";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS rounds the corners itself, so the green is full-bleed; the mark keeps ~18% padding.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#035031" }}>
        <BrandMarkIcon width={124} />
      </div>
    ),
    size,
  );
}
