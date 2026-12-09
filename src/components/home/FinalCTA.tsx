import AssessmentWizard from "@/components/lead/AssessmentWizard";

export default function FinalCTA() {
  return (
    <section data-nav-theme="dark" id="assessment" className="relative overflow-hidden bg-night py-24 text-white md:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="blob absolute -left-[10%] top-[10%] h-[45vw] w-[45vw] [--blob:rgb(29_154_116/.40)]" />
        <div className="blob absolute right-[-10%] bottom-[-20%] h-[45vw] w-[45vw] [--blob:rgb(124_58_237/.35)] [animation-delay:-7s]" />
      </div>
      <div className="pattern-girih absolute inset-0 opacity-60" />
      <div className="container-x relative grid gap-14 lg:grid-cols-[0.9fr_1.2fr] lg:items-center">
        <div>
          <p className="arabic text-5xl text-gold md:text-6xl">وَلَقَدْ يَسَّرْنَا الْقُرْآنَ</p>
          <p className="mt-3 text-base text-gold-soft/80 lg:text-sm">“And We have certainly made the Quran easy to remember.” Al-Qamar 54:17</p>
          <h2 className="h-section mt-10">Start with <span className="text-gradient-gold">3 Free Classes.</span></h2>
          <p className="mt-5 max-w-[42ch] text-lg text-white/75">Answer five quick questions. We’ll recommend the right course and tutor, then book your free classes at a time that suits you.</p>
          <ul className="mt-8 space-y-3 text-white/85">
            {["Free level check by a senior mentor", "Female tutors on request", "No card, no commitment"].map((x) => (
              <li key={x} className="flex items-center gap-3"><span className="grid h-6 w-6 place-items-center rounded-md bg-gold text-sm text-night">✓</span>{x}</li>
            ))}
          </ul>
        </div>
        <div data-lead-form className="rounded-[24px] border border-white/15 bg-white/[0.06] p-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)] md:p-9">
          <AssessmentWizard dark />
        </div>
      </div>
    </section>
  );
}
