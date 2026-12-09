import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { LOGO_GOLD, LOGO_GREEN, LOGO_VIEWBOX, MARK_VIEWBOX, mark, wordmark, type LogoShape } from "@/lib/logoPaths";

/** Clash Display 600 (ITF Free Font License), bundled so the OG image renders in the brand face. */
export const clashDisplay = () => readFile(join(process.cwd(), "assets/fonts/ClashDisplay-Semibold.ttf"));

const shape = (s: LogoShape, fill: string, i: number) => {
  const rule = s.evenodd ? { fillRule: "evenodd" as const, clipRule: "evenodd" as const } : {};
  return s.el === "polygon"
    ? <polygon key={i} points={s.points} fill={fill} {...rule} />
    : <path key={i} d={s.d} fill={fill} {...rule} />;
};

/** Full colour logo (mark + wordmark) for next/og images. */
export function BrandLogo({ width }: { width: number }) {
  const { w, h } = LOGO_VIEWBOX;
  return (
    <svg width={width} height={(width * h) / w} viewBox={`0 0 ${w} ${h}`}>
      {[...mark, ...wordmark].map((s, i) => shape(s, s.tone === "gold" ? LOGO_GOLD : LOGO_GREEN, i))}
    </svg>
  );
}

/** App-icon mark: white with the swoosh kept gold (same as src/app/icon.svg). */
export function BrandMarkIcon({ width }: { width: number }) {
  const { w, h } = MARK_VIEWBOX;
  return (
    <svg width={width} height={(width * h) / w} viewBox={`0 0 ${w} ${h}`}>
      {mark.map((s, i) => shape(s, s.tone === "gold" ? LOGO_GOLD : "#FFFFFF", i))}
    </svg>
  );
}
