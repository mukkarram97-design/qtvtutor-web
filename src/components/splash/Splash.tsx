"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import LogoMark from "@/components/ui/LogoMark";
import { LOGO_GOLD } from "@/lib/logoPaths";
import { markEnter } from "@/lib/markMotion";

/**
 * Homepage splash (every visit to /).
 * 1. The QTV mark: gold swoosh draws in, white Q turns into place  2. Bismillah writes in gold  3. Bar fills, counter runs to 100
 * 4. Doors open into the hero (no seam line). Fires "qtv:splash-done" so the hero starts its own intro.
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
      gsap.set(q(".sp-bar"), { scaleX: 1 });
      const t = gsap.to(el, { opacity: 0, duration: 0.4, delay: 0.3, onComplete: finish });
      return () => { t.kill(); document.documentElement.style.overflow = ""; };
    }

    // One continuous sequence, each step overlapping the next by ~.2s:
    // background → mark draws in → Bismillah writes (then fills, its outline fading so the letters settle sharp)
    // → bar fills → content fades → doors open. Transform/opacity only, no filters.
    const counter = { v: 0 };
    const tl = gsap.timeline({ onComplete: finish });
    tl.fromTo(q(".sp-bg"), { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: "power2.out" }, 0)
      .add(markEnter(q(".sp-mark")[0]).timeScale(1.55), 0.2)                                     // ≈ .2 – 1.5
      .fromTo(q(".sp-bism"), { strokeDashoffset: 2600 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }, 1.3)
      .to(q(".sp-bism"), { attr: { "fill-opacity": 1, "stroke-opacity": 0 }, duration: 0.45, ease: "power1.out" }, 1.95)
      .fromTo(q(".sp-meta"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 1.9)
      .fromTo(q(".sp-bar"), { scaleX: 0 }, { scaleX: 1, duration: 0.55, ease: "power2.inOut" }, 2.0)
      .to(counter, { v: 100, duration: 0.55, ease: "power2.inOut", onUpdate: () => {
        const n = q(".sp-count")[0] as HTMLElement | undefined; if (n) n.textContent = String(Math.round(counter.v));
      } }, 2.0)
      .to(q(".sp-content"), { autoAlpha: 0, y: -12, duration: 0.4, ease: "power2.in" }, 2.35)
      .to(q(".sp-door-l"), { xPercent: -100, duration: 0.8, ease: "expo.inOut", force3D: true }, 2.55)
      .to(q(".sp-door-r"), { xPercent: 100, duration: 0.8, ease: "expo.inOut", force3D: true }, 2.55);

    const skip = () => tl.progress(1);
    el.querySelector(".sp-skip")?.addEventListener("click", skip);
    return () => { tl.kill(); document.documentElement.style.overflow = ""; };
  }, []);

  if (gone) return null;
  return (
    <div ref={root} data-splash className="fixed inset-0 z-[100] text-white" role="status" aria-label="Loading QTV Tutor">
      <div className="sp-door-l absolute inset-y-0 left-0 w-1/2 overflow-hidden bg-night"><div className="pattern-girih absolute inset-0 w-[200%]" /></div>
      <div className="sp-door-r absolute inset-y-0 right-0 w-1/2 overflow-hidden bg-night"><div className="pattern-girih absolute inset-0 -left-full w-[200%]" /></div>
      <div className="pointer-events-none absolute inset-0 grid place-items-center">
        <div data-reveal className="sp-bg h-[90vmin] w-[90vmin] rounded-full bg-[radial-gradient(closest-side,rgba(124,58,237,.32),rgba(124,58,237,.12)_50%,transparent)]" />
      </div>

      <div className="sp-content absolute inset-0 grid place-items-center">
        <div className="flex flex-col items-center">
          <span data-reveal className="sp-mark block h-[min(30vmin,220px)] w-[min(38vmin,280px)]">
            <LogoMark variant="white" swoosh={LOGO_GOLD} className="block h-full w-full" />
          </span>
          <svg viewBox="0 0 900 220" className="mt-6 w-[min(420px,78vw)]" aria-label="Bismillah ir-Rahman ir-Raheem">
              <defs><linearGradient id="spg" x1="0" x2="1"><stop offset="0" stopColor="#f3e3b0" /><stop offset=".55" stopColor="#c9a54a" /><stop offset="1" stopColor="#f472b6" /></linearGradient></defs>
              <text className="sp-bism" x="450" y="150" textAnchor="middle" direction="rtl" fontFamily="Amiri, serif" fontWeight="700" fontSize="118"
                fill="url(#spg)" fillOpacity="0" stroke="#c9a54a" strokeOpacity="1" strokeWidth="1.2" strokeDasharray="2600" strokeDashoffset="2600">
                بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
              </text>
            </svg>
          <div data-reveal className="sp-meta mt-4 w-56">
            <div className="h-[3px] overflow-hidden rounded bg-white/10"><div className="sp-bar h-full origin-left bg-[linear-gradient(90deg,#1d9a74,#c9a54a,#f472b6)]" style={{ transform: "scaleX(0)" }} /></div>
            <p className="mt-3 flex justify-between text-sm text-white/60"><span>Preparing your classroom</span><span><span className="sp-count">0</span>%</span></p>
          </div>
        </div>
      </div>
      <button className="sp-skip absolute bottom-6 right-6 min-h-11 min-w-11 rounded-[10px] border border-white/20 px-5 py-2 text-base text-white/70 hover:text-white">Skip</button>
    </div>
  );
}
