import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import TrialForm from "@/components/ui/TrialForm";
import { steps } from "@/lib/site";

export const metadata: Metadata = { title: "Book a free trial class" };

export default function FreeTrialPage() {
  return (
    <>
      <PageHero arabic="ابدأ" title="Book your free trial." lede="Takes a minute. A senior mentor will assess the level, then you choose a schedule." />
      <section className="bg-sage py-20 md:py-28">
        <div className="container-x grid gap-14 md:grid-cols-[1.3fr_1fr]">
          <div className="rounded-[28px] bg-white p-7 md:p-10"><TrialForm /></div>
          <ol className="space-y-8">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-night font-display text-xl text-gold">{i + 1}</span>
                <div><p className="font-display text-2xl text-night">{s.title}</p><p className="text-mist">{s.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
