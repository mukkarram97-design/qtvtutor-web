"use client";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { LOGO_GOLD, LOGO_GREEN, wordmark, type LogoShape } from "@/lib/logoPaths";

/*
 * Footer wordmark "QTVtutor" (wordmark paths only, no Q mark) that keeps filling and draining with water.
 *  a. base: grey #2a3330 letters (empty)
 *  b. fill: the letters in brand gold / green, masked by two overlapping sine waves that ripple
 *     sideways (4s and 6s, opposite directions). The waves live in a <mask>, not a <clipPath>:
 *     a clipPath can't hold the <g> that raises both waves together, and browsers ignore it.
 *  c. the level loops: rise 3.5s → hold 1.2s → drain 3s → hold .6s (sine.inOut), repeat forever.
 *     It plays only while the wordmark is on screen (IntersectionObserver), like the ripple.
 *  d. a faint light band just under the surface, clipped to the letters
 *  e. the glow is a static radial gradient whose opacity follows the level (no animated drop-shadow filter)
 * Reduced motion: fully filled, still.
 */

// Wordmark bounds in logo units: x 77.3–269.1, y 20.1–61.3 (top of T/t to the tail of the Q).
// The viewBox hugs them, so the svg's bottom edge is the bottom of the letters (the footer's last pixel of content).
const VB = { x: 77, y: 20, w: 192.4, h: 41.6 };
const AMP = 1.6;            // wave height (logo units; 1 unit ≈ 5.7px at 1100px wide)
const EMPTY = VB.y + VB.h + AMP + 1; // surface below the letters
const FULL = 19.4;          // surface at the top edge: troughs just kiss the tops of T and t, so it still ripples

/** A sine-wave strip: surface at y=0, body down to `depth`. Wide enough to slide one wavelength. */
function wave(L: number, depth: number, body = true) {
  const x0 = VB.x - 2 * L;
  const n = Math.ceil((VB.w + 4 * L) / (L / 2));
  let d = `M${x0} 0 q${L / 4} ${-AMP} ${L / 2} 0`;
  for (let i = 1; i < n; i++) d += ` t${L / 2} 0`;
  return body ? `${d} V${depth} H${x0} Z` : d;
}
const WAVE_A = wave(40, 80);
const WAVE_B = wave(56, 80);
const SURFACE_A = wave(40, 0, false);

const Letters = ({ fill }: { fill?: (s: LogoShape) => string }) => (
  <>
    {wordmark.map((s, i) => (
      <path key={i} d={s.d} fill={fill?.(s)} {...(s.evenodd ? { fillRule: "evenodd" as const, clipRule: "evenodd" as const } : {})} />
    ))}
  </>
);

export default function FooterWater() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const el = root.current!;
    if (prefersReducedMotion()) { gsap.set(q(".water-rise"), { y: FULL - AMP - 1 }); gsap.set(q(".water-glow"), { opacity: 1 }); return; }

    const tl = gsap.timeline({ repeat: -1, paused: true, defaults: { ease: "sine.inOut" } });
    tl.fromTo(q(".water-rise"), { y: EMPTY }, { y: FULL, duration: 3.5 }, 0)
      .fromTo(q(".water-glow"), { opacity: 0 }, { opacity: 1, duration: 3.5 }, 0)
      .to(q(".water-rise"), { y: EMPTY, duration: 3 }, 3.5 + 1.2)
      .to(q(".water-glow"), { opacity: 0, duration: 3 }, 3.5 + 1.2)
      .to({}, { duration: 0.6 });                                    // hold empty, then repeat

    // Rise + ripple only while on screen.
    const io = new IntersectionObserver(([e]) => {
      el.classList.toggle("is-live", e.isIntersecting);
      if (e.isIntersecting) tl.play(); else tl.pause();
    });
    io.observe(el);
    return () => { io.disconnect(); el.classList.remove("is-live"); };
  }, { scope: root });

  const vb = `${VB.x} ${VB.y} ${VB.w} ${VB.h}`;
  return (
    <div ref={root} className="water relative mx-auto w-[min(92vw,1100px)] max-w-full" role="img" aria-label="QTV Tutor">
      {/* e. glow: gold over QTV, green over tutor. Static paint; only its opacity changes. */}
      <div aria-hidden className="water-glow pointer-events-none absolute inset-[-30%_-6%] bg-[radial-gradient(22%_50%_at_20%_55%,rgba(170,147,49,.28),transparent_70%),radial-gradient(45%_55%_at_64%_55%,rgba(3,80,49,.7),transparent_70%)]" />
      {/* a. empty letters */}
      <svg viewBox={vb} className="relative block h-auto w-full" aria-hidden>
        <g fill="#2a3330"><Letters /></g>
      </svg>

      {/* b–d. water. SSR renders it full, so the wordmark reads even before JS runs. */}
      <svg viewBox={vb} className="water-fill absolute inset-0 block h-auto w-full" aria-hidden>
        <defs>
          <mask id="qtv-water" maskUnits="userSpaceOnUse" x={VB.x - 10} y={VB.y - 10} width={VB.w + 20} height={VB.h + 20}>
            <g className="water-rise" transform={`translate(0 ${FULL - AMP - 1})`}>
              <path className="water-a" d={WAVE_A} fill="#fff" />
              <g transform="translate(0 0.7)"><path className="water-b" d={WAVE_B} fill="#fff" /></g>
            </g>
          </mask>
          <clipPath id="qtv-letters"><Letters /></clipPath>
        </defs>
        <g mask="url(#qtv-water)">
          <Letters fill={(s) => (s.tone === "gold" ? LOGO_GOLD : LOGO_GREEN)} />
          {/* d. light on the water, just under the surface */}
          <g clipPath="url(#qtv-letters)">
            <g className="water-rise" transform={`translate(0 ${FULL - AMP - 1})`}>
              <g transform="translate(0 1.6)"><path className="water-a" d={SURFACE_A} fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth="2.4" /></g>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
