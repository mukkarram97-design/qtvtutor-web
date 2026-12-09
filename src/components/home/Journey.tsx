"use client";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { journey } from "@/lib/site";

/** Pinned horizontal scroll through the real learning path. Numbered because it IS a sequence. */
export default function Journey() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion() || !track.current) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const distance = () => track.current!.scrollWidth - window.innerWidth;
      const tween = gsap.to(track.current, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current, start: "top top", end: () => "+=" + distance(),
          scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true,
          // Lenis scrolls on the GSAP ticker, so a transform pin updates in the same frame as the scroll (no jitter),
          // and unlike position:fixed it can't snap by a sub-pixel when the pin starts (that registered as layout shift).
          pinType: "transform",
        },
      });
      gsap.to(".journey-progress", { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + distance(), scrub: 1 } });
      gsap.utils.toArray<HTMLElement>(".journey-word").forEach((el) => {
        gsap.fromTo(el, { xPercent: 30, opacity: 0.15 }, {
          xPercent: -10, opacity: 1, ease: "none",
          scrollTrigger: { trigger: el, containerAnimation: tween, start: "left right", end: "center center", scrub: 1 },
        });
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section data-nav-theme="dark" ref={root} className="relative overflow-hidden bg-night text-white md:motion-safe:h-screen">
      <div className="pattern-girih absolute inset-0 opacity-60" />
      <div ref={track} className="relative flex flex-col md:motion-safe:h-full md:motion-safe:w-max md:motion-safe:flex-row md:motion-safe:items-center">
        <div className="container-x flex shrink-0 flex-col justify-center py-24 md:motion-safe:w-[42vw] md:motion-safe:max-w-none md:motion-safe:py-0 md:motion-safe:pl-[6vw]">
          <h2 className="h-section">From the First Letter to the Whole Quran.</h2>
          <p className="mt-5 max-w-[40ch] text-white/70">Every student follows the same proven path. Your tutor starts you where you are — you don’t have to begin at step one.</p>
          <Link href="/free-trial" className="btn btn-primary mt-8 self-start">Find Your Starting Point</Link>
        </div>

        {journey.map((j, i) => (
          <article key={j.step} className="relative flex shrink-0 flex-col justify-center border-t border-white/10 px-5 py-14 md:motion-safe:h-full md:motion-safe:w-[38vw] md:motion-safe:border-l md:motion-safe:border-t-0 md:motion-safe:px-[3vw] md:motion-safe:py-0">
            <span className="font-display text-gold">Step {i + 1} of {journey.length}</span>
            <p className="journey-word arabic mt-2 text-[clamp(4.5rem,10vw,10rem)] leading-none text-gold">{j.arabic}</p>
            <h3 className="mt-4 text-4xl">{j.step}</h3>
            <p className="mt-3 max-w-[32ch] text-white/70">{j.text}</p>
          </article>
        ))}
        <div className="hidden shrink-0 md:motion-safe:block md:motion-safe:w-[10vw]" />
      </div>

      <div className="absolute inset-x-0 bottom-0 hidden h-1 bg-white/10 md:motion-safe:block">
        <div className="journey-progress h-full origin-left scale-x-0 bg-gold" />
      </div>
    </section>
  );
}
