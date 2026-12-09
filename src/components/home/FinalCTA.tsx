import TrialForm from "@/components/ui/TrialForm";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-night py-24 text-white md:py-32">
      <div className="pattern-girih absolute inset-0 opacity-70" />
      <div className="container-x relative grid gap-14 md:grid-cols-[1fr_1.1fr] md:items-center">
        <div>
          <p className="arabic text-5xl text-gold md:text-6xl">وَلَقَدْ يَسَّرْنَا الْقُرْآنَ</p>
          <p className="mt-3 text-sm text-gold-soft/80">“And We have certainly made the Quran easy to remember.” Al-Qamar 54:17</p>
          <h2 className="mt-10 h-section">Your first class is free.</h2>
          <p className="mt-4 max-w-[42ch] text-white/70">Tell us who is learning. A senior mentor will assess the level and book a trial class at a time that suits you.</p>
        </div>
        <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur md:p-9">
          <TrialForm dark />
        </div>
      </div>
    </section>
  );
}
