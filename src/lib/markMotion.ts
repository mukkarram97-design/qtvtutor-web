"use client";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * One motion language for the QTV mark, wherever it appears (hero, splash, PageHero, OfferCTA, Suites hub, …).
 *  Enter:  the outlines draw in shape by shape (strokeDashoffset 1 → 0, stagger .12, 1.6s, power2.inOut)
 *          while the mark turns −30° → 0° and scales .7 → 1 (2s, expo.out); at 0.8s the fill fades in (1s).
 *  Scroll: a slow scrubbed turn of ±6° and a slight parallax (y −20px).
 * Everything is skipped under prefers-reduced-motion: the mark is rendered fully drawn and filled.
 * Works on any element that contains a <LogoMark> (see components/ui/LogoMark.tsx for the class names).
 */

/** The entrance as a timeline, so callers (hero, splash) can place it inside their own timeline. */
export function markEnter(root: Element, vars: gsap.TimelineVars = {}) {
  const body = root.querySelector(".mark-body");
  const lines = root.querySelectorAll(".mark-line");
  const fill = root.querySelector(".mark-fill");
  // The wrapper may carry data-reveal (hidden before paint). The tweens below render their start state
  // immediately (lines undrawn, fill at 0), so it can be shown now without a flash of the finished mark.
  gsap.set(root, { autoAlpha: 1 });
  const tl = gsap.timeline(vars);
  if (lines.length) tl.fromTo(lines, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, stagger: 0.12, ease: "power2.inOut" }, 0);
  if (fill) tl.fromTo(fill, { opacity: 0 }, { opacity: 1, duration: 1, ease: "power1.out" }, 0.8);
  if (body) tl.fromTo(body, { rotate: -30, scale: 0.7, transformOrigin: "50% 50%" }, { rotate: 0, scale: 1, duration: 2, ease: "expo.out" }, 0); // force3D "auto": 3D only while it moves
  return tl;
}

/** Scrubbed drift while the mark crosses the viewport (no y drift for marks sitting inside a badge or circle). Moves the <svg>, so wrapper positioning stays intact. */
export function markScroll(root: Element, parallax = true) {
  const svg = root.querySelector("svg");
  if (!svg) return;
  return gsap.fromTo(svg, { rotate: -6, y: 0 }, {
    rotate: 6, y: parallax ? -20 : 0, ease: "none", force3D: true,
    scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1 },
  });
}

export type MarkMode = "scroll" | "mount" | "manual";

/** Wire the standard motion onto a mark wrapper. "scroll": enter when it scrolls into view; "mount": enter immediately. */
export function markMotion(root: Element, { mode = "scroll", parallax = true }: { mode?: MarkMode; parallax?: boolean } = {}) {
  if (prefersReducedMotion() || mode === "manual") { gsap.set(root, { autoAlpha: 1 }); return; }
  markEnter(root, mode === "scroll" ? { scrollTrigger: { trigger: root, start: "top 88%", once: true } } : {});
  if (mode === "scroll") markScroll(root, parallax);
}
