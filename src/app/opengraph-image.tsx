import { ImageResponse } from "next/og";
import { StarMark, clashDisplay } from "@/lib/brandImage";

export const alt = "QTV Tutor: online Quran classes";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const clash = await clashDisplay();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", fontFamily: "Clash Display", color: "white", background: "linear-gradient(120deg, #0c2e25 0%, #0f3a2d 45%, #1e1240 100%)" }}>
        {/* glow behind the star */}
        <div style={{ position: "absolute", left: 50, top: 125, width: 380, height: 380, borderRadius: 9999, background: "radial-gradient(circle, rgba(201,165,74,.28) 0%, rgba(124,58,237,.18) 45%, rgba(0,0,0,0) 70%)" }} />
        <div style={{ display: "flex", alignItems: "center", width: "100%", padding: "0 80px", gap: 56 }}>
          <StarMark size={300} stroke={2.8} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 112, lineHeight: 1, letterSpacing: -2 }}>QTV Tutor</div>
            <div style={{ fontSize: 38, marginTop: 20, color: "rgba(255,255,255,.82)" }}>Learn the Quran live, one-to-one</div>
            <div style={{ display: "flex", marginTop: 40 }}>
              <div style={{ background: "#c9a54a", color: "#0c2e25", fontSize: 34, padding: "14px 30px", borderRadius: 9999 }}>3 free trial classes</div>
            </div>
          </div>
        </div>
        <div style={{ position: "absolute", bottom: 40, left: 80, fontSize: 28, color: "rgba(255,255,255,.6)", letterSpacing: 1 }}>qtvtutor.com</div>
      </div>
    ),
    { ...size, fonts: [{ name: "Clash Display", data: clash, weight: 600, style: "normal" }] },
  );
}
