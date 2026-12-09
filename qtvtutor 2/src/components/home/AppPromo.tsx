"use client";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import RubStar from "@/components/ui/RubStar";
import StoreBadges from "@/components/ui/StoreBadges";

export default function AppPromo() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(".phone-a", { y: 120, rotate: -10 }, { y: -40, rotate: -4, ease: "none", scrollTrigger: { trigger: root.current, scrub: true } });
    gsap.fromTo(".phone-b", { y: 200, rotate: 12 }, { y: -10, rotate: 6, ease: "none", scrollTrigger: { trigger: root.current, scrub: true } });
    gsap.fromTo(".app-star", { rotate: 0 }, { rotate: 90, ease: "none", scrollTrigger: { trigger: root.current, scrub: true } });
  }, { scope: root });

  return (
    <section ref={root} id="app" className="relative overflow-hidden bg-sage py-24 md:py-32">
      <div className="container-x grid items-center gap-16 md:grid-cols-2">
        <div>
          <h2 className="h-section text-night">Your classroom, in your pocket.</h2>
          <span className="chip bg-violet/10 text-violet">On iPhone and Android</span>
          <p className="lede mt-5">Join classes, rewatch recordings and check progress reports from the QTV Tutor app.</p>
          <div className="mt-8"><StoreBadges dark={false} /></div>

          <div className="mt-14 rounded-[24px] border border-night/10 bg-white p-7">
            <p className="font-display text-2xl text-night">The QTV Qaida, in print</p>
            <p className="mt-2 text-mist">Our own stitch-bound Qaida, written by our teachers. Each Tajweed sign is printed in its own colour, and the first lessons explain every letter’s sound in English.</p>
          </div>
        </div>

        <div className="relative h-[560px]">
          <RubStar className="app-star absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 text-gold/40" strokeWidth={0.8} />
          <Phone className="phone-a left-[8%] top-10" title="Today’s class" lines={["Surah Al-Mulk, ayah 1–5", "Tutor: Ustadha Amina", "6:30 pm your time"]} />
          <Phone className="phone-b right-[6%] top-24" title="Progress report" lines={["Tajweed: madd rules ✓", "New sabaq: 5 lines", "Next: revise ayah 1–10"]} dark />
        </div>
      </div>
    </section>
  );
}

function Phone({ className, title, lines, dark }: { className: string; title: string; lines: string[]; dark?: boolean }) {
  return (
    <div className={`absolute w-[230px] rounded-[36px] border-[10px] border-night p-5 shadow-[0_40px_80px_-30px_rgba(12,46,37,.6)] ${dark ? "bg-night-2 text-white" : "bg-white text-night"} ${className}`}>
      <div className="mx-auto mb-5 h-1.5 w-16 rounded-full bg-current opacity-20" />
      <p className="arabic text-center text-4xl text-gold">بِسْمِ اللَّهِ</p>
      <p className="mt-5 font-display text-xl">{title}</p>
      <ul className="mt-3 space-y-2 text-sm opacity-80">{lines.map((l) => <li key={l} className="rounded-lg bg-current/5 py-1">{l}</li>)}</ul>
      <div className="mt-6 h-10 rounded-full bg-emerald" />
    </div>
  );
}
