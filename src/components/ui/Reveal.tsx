"use client";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/** Splits a heading into lines/words and lifts them in on scroll. Used sparingly. */
export function RevealHeading({ as: Tag = "h2", children, className = "" }: { as?: "h1" | "h2" | "h3"; children: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion() || !ref.current) return;
    gsap.fromTo(ref.current.querySelectorAll("[data-w]"), { yPercent: 110, autoAlpha: 0 }, {
      yPercent: 0, autoAlpha: 1, duration: 1, ease: "expo.out", stagger: 0.05,
      scrollTrigger: { trigger: ref.current, start: "top 85%" },
    });
  }, { scope: ref });
  return (
    <Tag ref={ref} className={className} aria-label={children}>
      {children.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden>
          <span data-w data-reveal className="inline-block">{w}&nbsp;</span>
        </span>
      ))}
    </Tag>
  );
}
