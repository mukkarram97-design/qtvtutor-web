"use client";
import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Photo bento. Drop images into /public/images/ with these names (see IMAGES.md for
 * Higgsfield prompts and stock search terms). Until then a branded placeholder shows.
 */
const shots = [
  { src: "/images/kid-learning.jpg", alt: "A child reading Qaida on a tablet during a live class", label: "Child in a live Qaida class", span: "md:col-span-2 md:row-span-2", grad: "from-emerald via-teal-500 to-violet" },
  { src: "/images/female-tutor.jpg", alt: "A female tutor teaching online with a headset", label: "Female tutor teaching", span: "", grad: "from-violet to-rose" },
  { src: "/images/mushaf.jpg", alt: "An open Mushaf with soft light", label: "Open Mushaf, close-up", span: "", grad: "from-amber-400 via-gold to-emerald" },
  { src: "/images/family.jpg", alt: "A parent and child learning together at home", label: "Parent and child at home", span: "", grad: "from-sky-400 to-violet" },
  { src: "/images/app-phone.jpg", alt: "The QTV Tutor app on a phone", label: "QTV app screenshot", span: "", grad: "from-rose to-violet" },
];

export default function Gallery() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const q = gsap.utils.selector(root);
    q(".shot").forEach((el: HTMLElement, i: number) => {
      gsap.fromTo(el, { clipPath: "inset(30% 30% 30% 30% round 24px)", opacity: 0.3 }, { clipPath: "inset(0% 0% 0% 0% round 20px)", opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 45%", scrub: 1 } });
      gsap.fromTo(el.querySelector(".shot-media"), { scale: 1.35, yPercent: -6 }, { scale: 1.05, yPercent: 6, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 } });
      if (i === 0) gsap.to(q(".gal-word"), { xPercent: -30, ease: "none", scrollTrigger: { trigger: root.current, scrub: 1 } });
    });
  }, { scope: root });

  return (
    <section data-nav-theme="dark" ref={root} className="relative overflow-hidden bg-night py-24 text-white md:py-36">
      <p className="gal-word arabic pointer-events-none absolute left-[10%] top-6 whitespace-nowrap text-[11rem] leading-none text-white/[0.04]">طَلَبُ الْعِلْمِ فَرِيضَةٌ</p>
      <div className="container-x relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="h-section max-w-[14ch]">Inside a <span className="text-gradient-gold">QTV Class.</span></h2>
          <p className="max-w-[40ch] text-lg text-white/70">Real tutors and real students, learning together from 50 countries every day.</p>
        </div>
        <div className="mt-14 grid auto-rows-[240px] grid-cols-1 gap-4 md:grid-cols-4 md:auto-rows-[260px]">
          {shots.map((s) => <Shot key={s.src} {...s} />)}
        </div>
      </div>
    </section>
  );
}

function Shot({ src, alt, label, span, grad }: (typeof shots)[number]) {
  const [ok, setOk] = useState(true);
  return (
    <figure className={`shot group relative overflow-hidden rounded-[20px] ${span}`}>
      <div className="shot-media absolute inset-0">
        {ok ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} className="h-full w-full object-cover" onError={() => setOk(false)} ref={(el) => { if (el && el.complete && el.naturalWidth === 0) setOk(false); }} />
        ) : (
          <div className={`relative h-full w-full bg-gradient-to-br ${grad}`}>
            <div className="pattern-girih absolute inset-0 opacity-60" />
          </div>
        )}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <figcaption className="card-solid-dark absolute bottom-4 left-4 rounded-lg px-3 py-2 text-sm font-medium transition group-hover:-translate-y-1">
        {ok ? label : <>Image slot: {label}<span className="block text-xs text-white/60">{src}</span></>}
      </figcaption>
    </figure>
  );
}
