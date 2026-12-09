import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import AssessmentWizard from "@/components/lead/AssessmentWizard";

export const metadata: Metadata = { title: "Get 3 free trial classes", description: "Answer five quick questions and book 3 free one-to-one Quran classes. Female tutors available." };

export default function FreeTrialPage() {
  return (
    <>
      <PageHero arabic="ابدأ" title="Get Your 3 Free Classes." lede="Five quick questions, about a minute. A senior mentor checks your level, then you learn with your tutor for three classes, free." />
      <section data-nav-theme="light" className="bg-sage py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div data-lead-form className="rounded-[24px] bg-white p-6 shadow-[0_40px_80px_-50px_rgba(12,46,37,.5)] md:p-10"><AssessmentWizard /></div>
          <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            {[["1", "Free level check", "A senior mentor assesses reading and Tajweed."], ["2", "3 live classes", "One-to-one, 30 minutes each, with your tutor."], ["3", "Your plan", "Keep going only if you’re happy. Pay monthly."]].map(([n, h, p]) => (
              <div key={n} className="flex gap-4 rounded-2xl border border-night/10 bg-white p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-night font-display text-lg text-gold">{n}</span>
                <span><span className="block font-display text-xl text-night">{h}</span><span className="text-mist">{p}</span></span>
              </div>
            ))}
          </aside>
        </div>
      </section>
    </>
  );
}
