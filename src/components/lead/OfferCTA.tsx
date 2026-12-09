import Link from "next/link";
import AnimatedMark from "@/components/ui/AnimatedMark";

/** Informative CTA: explains exactly what the free offer includes before asking. */
export default function OfferCTA() {
  const inc = [
    ["Free Level Assessment", "A senior mentor checks reading and Tajweed level."],
    ["3 Live One-to-One Classes", "30 minutes each, with the tutor who would teach you."],
    ["A Personal Learning Plan", "Your course, pace and weekly schedule, written down."],
  ];
  return (
    <section data-nav-theme="light" className="bg-sage py-20 md:py-28">
      <div className="container-x">
        <div data-nav-theme="dark" className="relative grid overflow-hidden rounded-[24px] bg-[linear-gradient(120deg,#0c2e25,#1e1240_70%,#3b1235)] text-white md:grid-cols-[1.1fr_1fr]">
          <AnimatedMark variant="gold" className="pointer-events-none absolute -right-24 -top-16 h-[340px] w-[430px] opacity-20" />
          <div className="relative p-8 md:p-12">
            <span className="chip bg-gold/20 text-gold-soft">Free, No Card Needed</span>
            <h2 className="mt-5 text-[clamp(2.4rem,4.6vw,4.25rem)]">3 Free Trial Classes.<br /><span className="text-gradient-gold">Here’s What You Get.</span></h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/free-trial" className="btn btn-primary shine text-lg">Start My Free Assessment</Link>
              <span className="self-center text-sm text-white/60">Takes about a minute</span>
            </div>
          </div>
          <ol className="relative space-y-3 p-8 pt-0 md:p-12 md:pl-0">
            {inc.map(([h, p], i) => (
              <li key={h} className="glass flex gap-4 rounded-2xl p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gold font-display text-night">{i + 1}</span>
                <span><span className="block text-lg font-semibold">{h}</span><span className="text-white/65">{p}</span></span>
              </li>
            ))}
            <li className="px-2 pt-2 text-base text-white/55 lg:text-sm">Then choose a monthly plan only if you’re happy. Female tutors available.</li>
          </ol>
        </div>
      </div>
    </section>
  );
}
