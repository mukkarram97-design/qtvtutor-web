import Link from "next/link";
import RubStar from "@/components/ui/RubStar";

/** Informative CTA: explains exactly what the free offer includes before asking. */
export default function OfferCTA() {
  const inc = [
    ["Free level assessment", "A senior mentor checks reading and Tajweed level."],
    ["3 live one-to-one classes", "30 minutes each, with the tutor who would teach you."],
    ["A personal learning plan", "Your course, pace and weekly schedule, written down."],
  ];
  return (
    <section className="bg-sage py-20 md:py-28">
      <div className="container-x">
        <div className="relative grid overflow-hidden rounded-[24px] bg-[linear-gradient(120deg,#0c2e25,#1e1240_70%,#3b1235)] text-white md:grid-cols-[1.1fr_1fr]">
          <RubStar className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] animate-[spin_40s_linear_infinite] text-gold/20 motion-reduce:animate-none" strokeWidth={0.6} />
          <div className="relative p-8 md:p-12">
            <span className="chip bg-gold/20 text-gold-soft">Free, no card needed</span>
            <h2 className="mt-5 text-[clamp(2.4rem,4.6vw,4.25rem)]">3 free trial classes.<br /><span className="text-gradient-gold">Here’s what you get.</span></h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/free-trial" className="btn btn-primary shine text-lg">Start my free assessment</Link>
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
