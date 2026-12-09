import type { CSSProperties } from "react";
import { LOGO_GOLD, LOGO_GREEN, LOGO_VIEWBOX, MARK_VIEWBOX, mark as markShapes, wordmark, type LogoShape } from "@/lib/logoPaths";

type Variant = "color" | "white" | "auto";

/**
 * The official QTV Tutor logo, drawn inline from the original paths (src/lib/logoPaths.ts).
 * Gold parts paint with var(--logo-gold), green parts with var(--logo-green), so a parent can switch
 * colours and the fill cross-fades (.logo-shape → transition: fill .5s).
 *   variant="color"  original gold #AA9331 + green #035031 (light backgrounds)
 *   variant="white"  all white (dark backgrounds)
 *   variant="auto"   inherits --logo-gold / --logo-green from a parent (falls back to colour)
 * `mark` renders the icon only. `animated` adds the footer's looping motion classes (see globals.css).
 */
export default function Logo({
  variant = "color",
  mark = false,
  animated = false,
  className = "",
  style,
}: {
  variant?: Variant;
  mark?: boolean;
  animated?: boolean;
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

  const markGroup = (
    <g className={animated ? "logo-breathe" : undefined}>
      {markShapes.map((s, i) => <Shape key={i} s={s} />)}
    </g>
  );
  const letters = mark ? null : wordmark.map((s, i) => (
    <Shape key={i} s={s} className={animated ? "logo-float" : undefined} style={animated ? ({ "--i": i } as CSSProperties) : undefined} />
  ));

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${vb.w} ${vb.h}`}
      role="img"
      aria-label="QTV Tutor"
      className={`block ${className}`}
      style={{ aspectRatio: `${vb.w} / ${vb.h}`, overflow: "visible", ...vars, ...style } as CSSProperties}
    >
      {animated && (
        <defs>
          <radialGradient id="qtv-logo-glow">
            <stop offset="0" stopColor={LOGO_GOLD} stopOpacity=".7" />
            <stop offset=".5" stopColor={LOGO_GOLD} stopOpacity=".25" />
            <stop offset=".75" stopColor={LOGO_GREEN} stopOpacity=".08" />
            <stop offset="1" stopColor={LOGO_GREEN} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="qtv-logo-sheen-grad" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset=".5" stopColor="#fff" stopOpacity=".85" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          {/* The sheen only shows through the gold shapes; the copies move with the shapes they cover. */}
          <mask id="qtv-logo-gold-mask" maskUnits="userSpaceOnUse" x="-20" y="-20" width={vb.w + 40} height={vb.h + 40}>
            <g className="logo-breathe">
              {markShapes.filter((s) => s.tone === "gold").map((s, i) => <Shape key={i} s={s} fill="#fff" />)}
            </g>
            {!mark && wordmark.map((s, i) => s.tone === "gold" && (
              <Shape key={i} s={s} fill="#fff" className="logo-float" style={{ "--i": i } as CSSProperties} />
            ))}
          </mask>
        </defs>
      )}
      {animated && <ellipse className="logo-glow" cx="40" cy="33" rx="58" ry="46" fill="url(#qtv-logo-glow)" />}
      {markGroup}
      {letters}
      {animated && (
        <g mask="url(#qtv-logo-gold-mask)" aria-hidden>
          <rect className="logo-sheen" x="-70" y="-10" width="46" height={vb.h + 20} fill="url(#qtv-logo-sheen-grad)" />
        </g>
      )}
    </svg>
  );
}

function Shape({ s, fill, className, style }: { s: LogoShape; fill?: string; className?: string; style?: CSSProperties }) {
  const props = {
    className: fill ? className : `logo-shape ${className ?? ""}`.trim(),
    style: { fill: fill ?? (s.tone === "gold" ? `var(--logo-gold, ${LOGO_GOLD})` : `var(--logo-green, ${LOGO_GREEN})`), ...style },
    ...(s.evenodd ? { fillRule: "evenodd" as const, clipRule: "evenodd" as const } : {}),
  };
  return s.el === "polygon" ? <polygon points={s.points} {...props} /> : <path d={s.d} {...props} />;
}
