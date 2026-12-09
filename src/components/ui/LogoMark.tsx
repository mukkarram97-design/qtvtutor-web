import type { CSSProperties } from "react";
import { LOGO_GOLD, LOGO_GREEN, MARK_VIEWBOX, mark, type LogoShape } from "@/lib/logoPaths";

export type MarkVariant = "color" | "white" | "gold" | "line";

const LINE_GOLD = "#c9a54a";
const tones: Record<Exclude<MarkVariant, "line">, { q: string; swoosh: string }> = {
  color: { q: LOGO_GREEN, swoosh: LOGO_GOLD },
  white: { q: "#FFFFFF", swoosh: "#FFFFFF" },
  gold: { q: LOGO_GOLD, swoosh: LOGO_GOLD },
};

/**
 * The QTV "Q" mark (from public/brand/logo-mark.svg), drawn inline in two layers so it can draw itself in:
 *   .mark-body   the group src/lib/markMotion.ts turns and scales
 *   .mark-fill   the filled shapes (fade in after the outlines)
 *   .mark-line   one outline per shape (pathLength 1, hairline that never scales), drawn in with strokeDashoffset 1 → 0
 * Variants: "color" / "white" / "gold" are the solid logo (outline in the shape's own colour, so it looks
 * identical at rest); "line" is the hero's line drawing: gold 1px outlines over a faint gold → emerald fill.
 */
export default function LogoMark({
  variant = "color",
  swoosh,
  className = "",
  style,
  label,
}: {
  variant?: MarkVariant;
  /** Override the swoosh colour of a solid variant, e.g. gold swoosh on a white Q. */
  swoosh?: string;
  className?: string;
  style?: CSSProperties;
  /** Accessible name. Leave out for decorative use (hidden from screen readers). */
  label?: string;
}) {
  const line = variant === "line";
  const t = line ? null : tones[variant];
  const colour = (s: LogoShape) => (s.tone === "gold" ? swoosh ?? t!.swoosh : t!.q);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${MARK_VIEWBOX.w} ${MARK_VIEWBOX.h}`}
      className={className}
      style={{ overflow: "visible", ...style }}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true, focusable: false })}
    >
      {line && (
        <defs>
          {/* identical everywhere it is used, so a shared id is safe */}
          <linearGradient id="qtv-mark-line-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={LINE_GOLD} />
            <stop offset="1" stopColor="#1d9a74" />
          </linearGradient>
        </defs>
      )}
      <g className="mark-body">
        <g className="mark-fill">
          {mark.map((s, i) => (
            <Shape key={i} s={s} fill={line ? "url(#qtv-mark-line-fill)" : colour(s)} fillOpacity={line ? 0.12 : undefined} />
          ))}
        </g>
        <g className="mark-lines" fill="none" strokeLinejoin="round">
          {mark.map((s, i) => (
            <Shape key={i} s={s} className="mark-line" stroke={line ? LINE_GOLD : colour(s)} />
          ))}
        </g>
      </g>
    </svg>
  );
}

function Shape({ s, className, fill, fillOpacity, stroke }: { s: LogoShape; className?: string; fill?: string; fillOpacity?: number; stroke?: string }) {
  const p = {
    className,
    fill,
    fillOpacity,
    ...(stroke ? { stroke, strokeWidth: 1, vectorEffect: "non-scaling-stroke" as const, pathLength: 1, strokeDasharray: "1 1" } : {}),
    ...(s.evenodd ? { fillRule: "evenodd" as const, clipRule: "evenodd" as const } : {}),
  };
  return s.el === "polygon" ? <polygon points={s.points} {...p} /> : <path d={s.d} {...p} />;
}
