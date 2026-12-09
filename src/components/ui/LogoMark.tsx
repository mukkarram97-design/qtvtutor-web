import type { CSSProperties } from "react";
import { LOGO_GOLD, LOGO_GREEN, MARK_VIEWBOX, mark } from "@/lib/logoPaths";

export type MarkVariant = "color" | "white" | "gold";

const tones: Record<MarkVariant, { q: string; swoosh: string }> = {
  color: { q: LOGO_GREEN, swoosh: LOGO_GOLD },
  white: { q: "#FFFFFF", swoosh: "#FFFFFF" },
  gold: { q: LOGO_GOLD, swoosh: LOGO_GOLD },
};

/**
 * The QTV "Q" mark (from public/brand/logo-mark.svg), drawn inline.
 * .mark-q = the green Q, .mark-swoosh = the gold swoosh; src/lib/markMotion.ts animates both.
 * The swoosh carries a hairline stroke (pathLength 100) so it can "draw in"; at rest it looks identical.
 */
export default function LogoMark({
  variant = "color",
  swoosh,
  className = "",
  style,
  label,
}: {
  variant?: MarkVariant;
  /** Override the swoosh colour, e.g. gold swoosh on a white Q. */
  swoosh?: string;
  className?: string;
  style?: CSSProperties;
  /** Accessible name. Leave out for decorative use (hidden from screen readers). */
  label?: string;
}) {
  const t = tones[variant];
  const sw = swoosh ?? t.swoosh;
  const [swooshShape, ...qShapes] = mark;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${MARK_VIEWBOX.w} ${MARK_VIEWBOX.h}`}
      className={className}
      style={{ overflow: "visible", ...style }}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true, focusable: false })}
    >
      <g className="mark-q" fill={t.q}>
        {qShapes.map((s, i) =>
          s.el === "polygon"
            ? <polygon key={i} points={s.points} {...(s.evenodd ? { fillRule: "evenodd", clipRule: "evenodd" } : {})} />
            : <path key={i} d={s.d} {...(s.evenodd ? { fillRule: "evenodd", clipRule: "evenodd" } : {})} />,
        )}
      </g>
      <polygon
        className="mark-swoosh"
        points={swooshShape.points}
        fill={sw}
        stroke={sw}
        strokeWidth={0.6}
        strokeLinejoin="round"
        pathLength={100}
        strokeDasharray={100}
      />
    </svg>
  );
}
