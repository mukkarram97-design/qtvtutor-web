"use client";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { steps } from "@/lib/site";
import { RevealHeading } from "@/components/ui/Reveal";

export default function HowItWorks() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const path = root.current!.querySelector<SVGPathElement>(".hiw-path");
    if (path) {
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(path, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top 60%", end: "bottom 70%", scrub: 1 } });
    }
    gsap.utils.toArray<HTMLElement>(".hiw-step").forEach((el) => {
      gsap.fromTo(el, { opacity: 0.2, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.8, scrollTrigger: { trigger: el, start: "top 75%", toggleActions: "play none none reverse" } });
    });
  }, { scope: root });

  return (
    <section data-nav-theme="light" ref={root} id="how-it-works" className="relative overflow-hidden bg-sage py-24 md:py-36">
      <div className="container-x">
        <RevealHeading className="max-w-[16ch] h-section text-night">Your First Class in Three Steps.</RevealHeading>

        <div className="relative mt-16">
          <svg className="pointer-events-none absolute inset-0 hidden h-full w-full md:block" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden>
            <path className="hiw-path" d="M60 150 C 260 20, 380 280, 600 150 S 940 20, 1140 150" fill="none" stroke="#c9a54a" strokeWidth="2" strokeDasharray="6 8" vectorEffect="non-scaling-stroke" />
          </svg>
          <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((s, i) => (
              <li key={s.title} className="hiw-step relative rounded-[28px] bg-white p-8 shadow-[0_30px_60px_-40px_rgba(12,46,37,.5)]">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-night font-display text-2xl text-gold">{i + 1}</span>
                <h3 className="mt-6 text-3xl text-night">{s.title}</h3>
                <p className="mt-3 text-mist">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-12 text-center">
          <Link href="/free-trial" className="btn btn-emerald">Start My Free Assessment</Link>
        </div>
      </div>
    </section>
  );
}
