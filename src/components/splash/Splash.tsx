"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import LogoMark from "@/components/ui/LogoMark";
import { LOGO_GOLD } from "@/lib/logoPaths";
import { markEnter } from "@/lib/markMotion";

/**
 * Homepage splash (every visit to /).
 * 1. The QTV mark: gold swoosh draws in, white Q turns into place  2. Bismillah writes in gold  3. Counter runs to 100
 * 4. Doors open into the hero. Fires "qtv:splash-done" so the hero starts its own intro.
 */
export default function Splash() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = root.current!;
    const q = gsap.utils.selector(el);
    document.documentElement.style.overflow = "hidden";

    const finish = () => {
      document.documentElement.style.overflow = "";
      (window as unknown as { __qtvSplashDone?: boolean }).__qtvSplashDone = true;
      window.dispatchEvent(new Event("qtv:splash-done"));
      setGone(true);
    };

    if (prefersReducedMotion()) {
      const t = gsap.to(el, { opacity: 0, duration: 0.4, delay: 0.3, onComplete: finish });
      return () => { t.kill(); document.documentElement.style.overflow = ""; };
    }

    const counter = { v: 0 };
    const tl = gsap.timeline({ onComplete: finish });
    tl.fromTo(q(".sp-mark"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.out" }, 0)
      .add(markEnter(q(".sp-mark")[0]), 0)
      .fromTo(q(".sp-bism"), { strokeDashoffset: 2600 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, 0.6)
      .to(q(".sp-bism"), { attr: { "fill-opacity": 1 }, duration: 0.5 }, 1.4)
      .to(counter, { v: 100, duration: 1.9, ease: "power2.inOut", onUpdate: () => {
        const n = q(".sp-count")[0] as HTMLElement | undefined; if (n) n.textContent = String(Math.round(counter.v));
      } }, 0)
      .fromTo(q(".sp-bar"), { scaleX: 0 }, { scaleX: 1, duration: 1.9, ease: "power2.inOut" }, 0)
      .to(q(".sp-content"), { scale: 1.15, opacity: 0, filter: "blur(10px)", duration: 0.55, ease: "power2.in" }, 2.0)
      .to(q(".sp-door-l"), { xPercent: -100, duration: 0.9, ease: "expo.inOut" }, 2.25)
      .to(q(".sp-door-r"), { xPercent: 100, duration: 0.9, ease: "expo.inOut" }, 2.25)
      .to(q(".sp-seam"), { scaleY: 0, opacity: 0, duration: 0.4 }, 2.25);

    const skip = () => tl.progress(1);
    el.querySelector(".sp-skip")?.addEventListener("click", skip);
    return () => { tl.kill(); document.documentElement.style.overflow = ""; };
  }, []);

  if (gone) return null;
  return (
    <div ref={root} data-splash className="fixed inset-0 z-[100] text-white" role="status" aria-label="Loading QTV Tutor">
      <div className="sp-door-l absolute inset-y-0 left-0 w-1/2 overflow-hidden bg-night"><div className="pattern-girih absolute inset-0 w-[200%]" /></div>
      <div className="sp-door-r absolute inset-y-0 right-0 w-1/2 overflow-hidden bg-night"><div className="pattern-girih absolute inset-0 -left-full w-[200%]" /></div>
      <span className="sp-seam absolute inset-y-0 left-1/2 w-px origin-center bg-gold/40" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/30 blur-[100px]" />

      <div className="sp-content absolute inset-0 grid place-items-center">
        <div className="flex flex-col items-center">
          <span className="sp-mark block h-[min(30vmin,220px)] w-[min(38vmin,280px)] drop-shadow-[0_0_40px_rgba(170,147,49,.35)]">
            <LogoMark variant="white" swoosh={LOGO_GOLD} className="block h-full w-full" />
          </span>
          <svg viewBox="0 0 900 220" className="mt-6 w-[min(420px,78vw)]" aria-label="Bismillah ir-Rahman ir-Raheem">
              <defs><linearGradient id="spg" x1="0" x2="1"><stop offset="0" stopColor="#f3e3b0" /><stop offset=".55" stopColor="#c9a54a" /><stop offset="1" stopColor="#f472b6" /></linearGradient></defs>
              <text className="sp-bism" x="450" y="150" textAnchor="middle" direction="rtl" fontFamily="Amiri, serif" fontWeight="700" fontSize="118"
                fill="url(#spg)" fillOpacity="0" stroke="#c9a54a" strokeWidth="1.2" strokeDasharray="2600" strokeDashoffset="2600">
                بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
              </text>
            </svg>
          <div className="mt-4 w-56">
            <div className="h-[3px] overflow-hidden rounded bg-white/10"><div className="sp-bar h-full origin-left bg-[linear-gradient(90deg,#1d9a74,#c9a54a,#f472b6)]" /></div>
            <p className="mt-3 flex justify-between text-sm text-white/60"><span>Preparing your classroom</span><span><span className="sp-count">0</span>%</span></p>
          </div>
        </div>
      </div>
      <button className="sp-skip absolute bottom-6 right-6 min-h-11 min-w-11 rounded-[10px] border border-white/20 px-5 py-2 text-base text-white/70 hover:text-white">Skip</button>
    </div>
  );
}
