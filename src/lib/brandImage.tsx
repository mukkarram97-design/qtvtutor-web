import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Clash Display 600 (ITF Free Font License), bundled so OG / app icons render in the brand face. */
export const clashDisplay = () => readFile(join(process.cwd(), "assets/fonts/ClashDisplay-Semibold.ttf"));

/** Rub el Hizb mark used by the app icon and OG image (same geometry as src/app/icon.svg). */
export function StarMark({ size, stroke = 4 }: { size: number; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      <g fill="none" stroke="#c9a54a" strokeWidth={stroke} strokeLinejoin="miter">
        <rect x="18" y="18" width="28" height="28" />
        <rect x="18" y="18" width="28" height="28" transform="rotate(45 32 32)" />
      </g>
      <circle cx="32" cy="32" r="5" fill="#c9a54a" />
    </svg>
  );
}
