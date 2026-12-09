import { ImageResponse } from "next/og";
import { BrandLogo, clashDisplay } from "@/lib/brandImage";

export const alt = "QTV Tutor: online Quran classes";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const clash = await clashDisplay();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", fontFamily: "Clash Display", color: "#10201B", background: "linear-gradient(180deg, #EEF3EE 0%, #FFFFFF 100%)" }}>
        {/* soft gold / green glow behind the logo */}
        <div style={{ position: "absolute", left: 250, top: 40, width: 700, height: 380, borderRadius: 9999, background: "radial-gradient(circle, rgba(170,147,49,.16) 0%, rgba(238,243,238,0) 70%)" }} />
        <BrandLogo width={820} />
        <div style={{ fontSize: 50, marginTop: 44, letterSpacing: -0.5 }}>Learn the Quran live, one-to-one</div>
        <div style={{ display: "flex", marginTop: 30 }}>
          <div style={{ background: "#AA9331", color: "#10201B", fontSize: 32, padding: "12px 32px", borderRadius: 9999 }}>3 free trial classes</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Clash Display", data: clash, weight: 600, style: "normal" }] },
  );
}
