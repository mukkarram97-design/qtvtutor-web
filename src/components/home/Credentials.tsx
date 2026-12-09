"use client";
import Link from "next/link";
import AnimatedMark from "@/components/ui/AnimatedMark";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { site } from "@/lib/site";

/** ﷺ needs an Arabic font to render properly. */
const Saw = () => <span className="arabic mx-0.5 inline-block align-middle text-[0.9em]">ﷺ</span>;
const withSaw = (t: string) => t.includes("ﷺ") ? <>{t.replace(" ﷺ", "")} <Saw /></> : t;

const chain = [
  { k: "The Prophet ﷺ", s: "Received the Quran" },
  { k: "The Companions", s: "Learned it from him" },
  { k: "Generations of Reciters", s: "Teacher to student" },
  { k: "Your QTV Tutor", s: "Holds an ijazah" },
  { k: "You", s: "Next in the chain", you: true },
];

const proofs = [
  { big: "Ijazah", small: "certified Quran tutors" },
  { big: "2012", small: "teaching online since" },
  { big: "200+", small: "tutors, male and female" },
  { big: "1-to-1", small: "every class, every student" },
];

export default function Credentials() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion()) { gsap.set(root.current!.querySelectorAll("[data-reveal]"), { autoAlpha: 1 }); return; }
    const q = gsap.utils.selector(root);
    gsap.to(q(".seal-ring"), { rotate: 360, duration: 30, repeat: -1, ease: "none" });
    gsap.fromTo(q(".seal"), { scale: 0.4, rotate: -120, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, ease: "back.out(1.4)", duration: 1.6, scrollTrigger: { trigger: root.current, start: "top 70%" } });
    const tl = gsap.timeline({ scrollTrigger: { trigger: q(".chain")[0], start: "top 80%", end: "bottom 55%", scrub: 1 } });
    // No sideways movement: the circles must stay centred on the line.
    tl.fromTo(q(".chain-line"), { scaleY: 0 }, { scaleY: 1, ease: "none" }, 0)
      .fromTo(q(".chain-node"), { autoAlpha: 0.25 }, { autoAlpha: 1, stagger: 0.2, ease: "none" }, 0)
      .fromTo(q(".chain-dot"), { scale: 0.6 }, { scale: 1, stagger: 0.2, ease: "none" }, 0);
    gsap.fromTo(q(".proof"), { y: 50, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: q(".proofs")[0], start: "top 85%" } });
  }, { scope: root });

  return (
    <section data-nav-theme="dark" ref={root} className="relative overflow-hidden bg-[#08130f] py-24 text-white md:py-36">
      <div className="pointer-events-none absolute inset-0">
        <div className="blob absolute -left-[10%] top-[20%] h-[40vw] w-[40vw] [--blob:rgb(201_165_74/.20)]" />
        <div className="blob absolute right-[-5%] bottom-[-10%] h-[40vw] w-[40vw] [--blob:rgb(124_58_237/.25)] [animation-delay:-9s]" />
      </div>
      <div className="pattern-girih absolute inset-0 opacity-40" />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <span className="chip bg-gold/15 text-gold-soft">Certified, Not Just Qualified</span>
          <h2 className="h-section mt-5">Taught by <span className="text-gradient-gold whitespace-nowrap">Ijazah-Certified</span> Tutors.</h2>
          <p className="mt-6 max-w-[48ch] text-lg text-white/70">
            An ijazah is a licence to teach the Quran, granted by a teacher who holds one, in an unbroken chain going back to the Prophet <Saw />. When you learn with QTV, you join that chain.
          </p>

          {/* Seal */}
          <div data-reveal className="seal relative mt-12 h-56 w-56">
            <svg viewBox="0 0 200 200" className="seal-ring absolute inset-0 h-full w-full" aria-hidden>
              <defs><path id="sealPath" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" /></defs>
              <text fill="#e6d19a" fontSize="13.5" letterSpacing="3.2" fontFamily="var(--font-sans)" fontWeight="600">
                <textPath href="#sealPath">IJAZAH CERTIFIED ✦ QTV TUTOR ✦ SINCE 2012 ✦</textPath>
              </text>
            </svg>
            <div className="absolute inset-[22%] grid place-items-center rounded-full bg-[radial-gradient(circle_at_30%_30%,#f3e3b0,#c9a54a_55%,#8a6d22)] shadow-[0_0_60px_rgba(201,165,74,.45),inset_0_-6px_14px_rgba(0,0,0,.3)]">
              <span className="arabic text-3xl text-night">إِجَازَة</span>
            </div>
          </div>
        </div>

        {/* Sanad chain */}
        <div className="chain">
          {/* Every row: 1px border + 1rem padding, then a 56px circle, so circle centres sit at 1px + 1rem + 28px. */}
          <ol className="relative space-y-4">
            <li aria-hidden className="chain-line absolute m-0 bottom-[44px] left-[calc(1rem+29px)] top-[44px] w-[3px] -translate-x-1/2 origin-top rounded bg-[linear-gradient(#c9a54a,#7c3aed,#f472b6)]" />
            {chain.map((c) => (
              <li key={c.k} className={`chain-node relative grid grid-cols-[56px_1fr] items-center gap-5 rounded-2xl border p-4 ${c.you ? "glass-flat !border-gold/60" : "border-transparent"}`}>
                <span className={`chain-dot relative z-10 grid h-14 w-14 place-items-center rounded-full border-2 ${c.you ? "border-gold bg-gold text-night" : "border-gold/60 bg-[#08130f] text-gold"}`}>
                  <AnimatedMark variant={c.you ? "white" : "gold"} parallax={false} className="h-6 w-7" />
                </span>
                <span>
                  <span className={`block font-display text-2xl ${c.you ? "text-gold-soft" : ""}`}>{withSaw(c.k)}</span>
                  <span className="text-white/60">{c.s}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="proofs container-x relative mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {proofs.map((p) => (
          <div key={p.big} data-reveal className="proof card-solid-dark rounded-2xl p-6">
            <p className="font-display text-4xl text-gold-soft">{p.big}</p>
            <p className="mt-1 text-white/70">{p.small}</p>
          </div>
        ))}
      </div>

      <div className="container-x relative mt-6">
        <Link href={site.trustpilot} target="_blank" rel="noopener" className="glass-flat group flex flex-col items-start justify-between gap-4 rounded-2xl p-6 transition hover:border-[#00b67a]/60 sm:flex-row sm:items-center">
          <span className="flex items-center gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-[#00b67a] text-2xl text-white" aria-hidden>★</span>
            <span><span className="block text-lg font-semibold">Reviewed by Families on Trustpilot</span><span className="text-white/60">Read what parents and students say, in their own words.</span></span>
          </span>
          <span className="font-semibold text-[#00b67a] group-hover:underline">Read Our Reviews</span>
        </Link>
      </div>
    </section>
  );
}
