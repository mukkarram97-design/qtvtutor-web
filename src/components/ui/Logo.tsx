import type { CSSProperties } from "react";
import { LOGO_GOLD, LOGO_GREEN, LOGO_VIEWBOX, MARK_VIEWBOX, mark as markShapes, wordmark, type LogoShape } from "@/lib/logoPaths";

type Variant = "color" | "white" | "auto";

/**
 * The official QTV Tutor logo, drawn inline from the original paths (src/lib/logoPaths.ts).
 * Gold parts paint with var(--logo-gold), green parts with var(--logo-green).
 *   variant="color"  original gold #AA9331 + green #035031 (light backgrounds)
 *   variant="white"  all white (dark backgrounds)
 *   variant="auto"   inherits --logo-gold / --logo-green from a parent (falls back to colour)
 * `mark` renders the icon only (for the mark with motion, use AnimatedMark / LogoMark).
 */
export default function Logo({
  variant = "color",
  mark = false,
  className = "",
  style,
}: {
  variant?: Variant;
  mark?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const vb = mark ? MARK_VIEWBOX : LOGO_VIEWBOX;
  const vars =
    variant === "white"
      ? { "--logo-gold": "#FFFFFF", "--logo-green": "#FFFFFF" }
      : variant === "color"
        ? { "--logo-gold": LOGO_GOLD, "--logo-green": LOGO_GREEN }
        : {};
  const shapes = mark ? markShapes : [...markShapes, ...wordmark];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${vb.w} ${vb.h}`}
      role="img"
      aria-label="QTV Tutor"
      className={`block ${className}`}
      style={{ aspectRatio: `${vb.w} / ${vb.h}`, overflow: "visible", ...vars, ...style } as CSSProperties}
    >
      {shapes.map((s, i) => <Shape key={i} s={s} />)}
    </svg>
  );
}

function Shape({ s }: { s: LogoShape }) {
  const props = {
    className: "logo-shape",
    style: { fill: s.tone === "gold" ? `var(--logo-gold, ${LOGO_GOLD})` : `var(--logo-green, ${LOGO_GREEN})` },
    ...(s.evenodd ? { fillRule: "evenodd" as const, clipRule: "evenodd" as const } : {}),
  };
  return s.el === "polygon" ? <polygon points={s.points} {...props} /> : <path d={s.d} {...props} />;
}
