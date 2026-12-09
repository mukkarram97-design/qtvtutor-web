"use client";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import RubStar from "@/components/ui/RubStar";

/*
 * Giant "QTVtutor" that fills with liquid gold as you scroll to the end of the page.
 * Two copies of the text: an empty dark base with a thin gold outline, and a gradient copy
 * masked by a wavy path. The wave drifts sideways (CSS) and rises with scroll (GSAP scrub).
 * Server render + reduced motion = fully filled, still.
 */

// Measured in Clash Display 700 at font-size 200: advance 985, ink from 136 above to 28 below the baseline.
// textLength pins the width, so a fallback font can't overflow the viewBox.
const FONT = 200;
const W = 990;
const H = 180;
const BASELINE = 146;
const TEXT_W = 985;
const INK_TOP = BASELINE - 136;
const INK_BOTTOM = BASELINE + 28;

// One wave period, repeated past the right edge so a translateX of -P loops seamlessly.
const P = 160;
const A = 10;
const WAVE = (() => {
  let d = `M0 0`;
  for (let x = 0; x < W + 2 * P; x += P) d += ` q${P / 4} ${-A} ${P / 2} 0 t${P / 2} 0`;
  return `${d} V${H * 2} H0 Z`;
})();

export default function FooterWordmark() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const el = root.current!;
    const level = el.querySelector<SVGGElement>(".liquid-level")!;
    const footer = el.closest("footer")!;
    // Empty: the wave sits below the letters. Full: it has passed above them.
    // Starts when the wordmark itself enters (not the footer top), so the whole fill happens on screen,
    // and finishes as the footer bottom reaches the bottom of the viewport.
    gsap.fromTo(level, { y: INK_BOTTOM + A }, {
      y: INK_TOP - A * 2, ease: "none",
      // refreshPriority -1: the footer lives in the layout, so this trigger is created before the page's
      // pinned sections; it must measure after their pin spacing is added.
      scrollTrigger: { trigger: el.querySelector('svg[aria-label="QTV Tutor"]'), start: "top bottom", endTrigger: footer, end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true, refreshPriority: -1 },
    });
  }, { scope: root });

  return (
    <div ref={root} className="flex flex-col items-center gap-6 lg:flex-row lg:items-center lg:gap-10">
      {/* Star with a conic glow */}
      <div className="relative grid h-24 w-24 shrink-0 place-items-center sm:h-32 sm:w-32 lg:h-[clamp(9rem,13vw,13rem)] lg:w-[clamp(9rem,13vw,13rem)]">
        <div className="absolute inset-[8%] rounded-full bg-[conic-gradient(from_0deg,#1d9a74,#7c3aed,#f472b6,#1d9a74)] opacity-45 blur-2xl" />
        <div className="footer-star relative h-full w-full">
          <RubStar className="h-full w-full text-gold drop-shadow-[0_0_14px_rgba(201,165,74,.55)]" strokeWidth={1.6} />
        </div>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img" aria-label="QTV Tutor"
        className="block h-auto min-w-0 max-w-full"
        style={{ width: `min(100%, calc(clamp(4rem, 17vw, 16rem) * ${W / FONT}))` }}
      >
        <defs>
          <linearGradient id="qtv-liquid-grad" x1="0" x2="1" y1="0" y2="0.35">
            <stop offset="0" stopColor="#e6d19a" />
            <stop offset="0.5" stopColor="#c9a54a" />
            <stop offset="1" stopColor="#f472b6" />
          </linearGradient>
          {/* A mask, not a clipPath: clipPath can't contain <g>, and the <g> carries the rise while the path carries the drift. */}
          <mask id="qtv-liquid-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
            <g className="liquid-level" transform={`translate(0 ${INK_TOP - A * 2})`}>
              <path className="liquid-wave" d={WAVE} fill="#fff" />
            </g>
          </mask>
        </defs>

        {/* Empty letters with a thin gold outline */}
        <text className="liquid-base" x="0" y={BASELINE} textLength={TEXT_W} lengthAdjust="spacingAndGlyphs"
          fontSize={FONT} fontWeight="700" style={{ fontFamily: "var(--font-display)" }}
          fill="#16201c" stroke="#c9a54a" strokeOpacity="0.6" strokeWidth="1.2" vectorEffect="non-scaling-stroke">QTVtutor</text>
        {/* Liquid */}
        <text x="0" y={BASELINE} textLength={TEXT_W} lengthAdjust="spacingAndGlyphs"
          fontSize={FONT} fontWeight="700" style={{ fontFamily: "var(--font-display)" }}
          fill="url(#qtv-liquid-grad)" mask="url(#qtv-liquid-mask)" aria-hidden>QTVtutor</text>
      </svg>
    </div>
  );
}
