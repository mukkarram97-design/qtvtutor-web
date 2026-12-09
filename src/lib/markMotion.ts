"use client";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * One motion language for the QTV mark, wherever it appears.
 *  Enter:  the gold swoosh draws in (stroke-dash) then fills; the Q scales .85 → 1 and turns −12° → 0° (expo.out).
 *  Scroll: a slow scrubbed turn of ±6° and a slight parallax (y −20px).
 * Everything is skipped under prefers-reduced-motion (the mark simply sits there, fully drawn).
 */

/** The entrance as a timeline, so callers (hero, splash) can place it inside their own timeline. */
export function markEnter(root: Element, vars: gsap.TimelineVars = {}) {
  const swoosh = root.querySelector(".mark-swoosh");
  const q = root.querySelector(".mark-q");
  const tl = gsap.timeline({ defaults: { ease: "expo.out" }, ...vars });
  if (swoosh) {
    tl.fromTo(swoosh, { strokeDashoffset: 100, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, 0)
      .to(swoosh, { fillOpacity: 1, duration: 0.6, ease: "power1.out" }, 0.85);
  }
  if (q) tl.fromTo(q, { scale: 0.85, rotate: -12, transformOrigin: "50% 50%" }, { scale: 1, rotate: 0, duration: 1.5 }, 0);
  return tl;
}

/** Scrubbed drift while the mark crosses the viewport (no y drift for marks sitting inside a badge or circle). Moves the <svg>, so wrapper positioning stays intact. */
export function markScroll(root: Element, parallax = true) {
  const svg = root.querySelector("svg");
  if (!svg) return;
  return gsap.fromTo(svg, { rotate: -6, y: 0 }, {
    rotate: 6, y: parallax ? -20 : 0, ease: "none",
    scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
  });
}

export type MarkMode = "scroll" | "mount" | "manual";

/** Wire the standard motion onto a mark wrapper. "scroll": enter when it scrolls into view; "mount": enter immediately. */
export function markMotion(root: Element, { mode = "scroll", parallax = true }: { mode?: MarkMode; parallax?: boolean } = {}) {
  if (prefersReducedMotion() || mode === "manual") return;
  markEnter(root, mode === "scroll" ? { scrollTrigger: { trigger: root, start: "top 88%", once: true } } : {});
  if (mode === "scroll") markScroll(root, parallax);
}
