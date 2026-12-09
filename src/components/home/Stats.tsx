"use client";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { stats } from "@/lib/site";

export default function Stats() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    root.current!.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
      const end = Number(el.dataset.count);
      const from = el.dataset.plain ? end - 14 : 0;
      const obj = { v: from };
      gsap.to(obj, {
        v: end, duration: 2.2, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
        onUpdate: () => (el.textContent = Math.round(obj.v).toString()),
      });
    });
    gsap.fromTo(".stats-arabic", { xPercent: 10 }, { xPercent: -20, ease: "none", scrollTrigger: { trigger: root.current, scrub: 1 } });
  }, { scope: root });

  return (
    <section data-nav-theme="light" ref={root} className="relative overflow-hidden bg-emerald py-24 text-white md:py-28">
      <p className="stats-arabic arabic pointer-events-none absolute -bottom-10 left-0 whitespace-nowrap text-[14rem] leading-none text-white/[0.07]">وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا</p>
      <dl className="container-x relative grid grid-cols-2 gap-y-12 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse border-l border-white/25 pl-6">
            <dt className="mt-2 text-white/75">{s.label}</dt>
            <dd className="font-display text-[clamp(3rem,6vw,5rem)] leading-none text-gold-soft">
              <span data-count={s.value} data-plain={s.plain ? "1" : undefined}>{s.value}</span>{s.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
