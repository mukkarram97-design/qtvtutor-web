import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { features, plans } from "@/lib/site";

export const metadata: Metadata = { title: "Fees and plans" };

export default function FeesPage() {
  return (
    <>
      <PageHero arabic="الرسوم" title="Simple Monthly Plans." lede="Pay by the month for the number of days you want. Your first 3 classes are free, and you can change plan at any time." />
      <section data-nav-theme="light" className="bg-sage py-20 md:py-28">
        <div className="container-x">
          <div className="grid gap-5 md:grid-cols-3">
            {plans.map((p) => (
              <div key={p.name} data-nav-theme={p.featured ? "dark" : "light"} className={`flex flex-col rounded-[28px] p-8 ${p.featured ? "bg-night text-white md:-translate-y-4" : "bg-white text-night"}`}>
                {p.featured && <span className="mb-4 self-start rounded-full bg-gold px-3 py-1 text-xs font-semibold text-night">Most Chosen</span>}
                <p className="font-display text-3xl">{p.name}</p>
                <p className={`mt-1 text-base lg:text-sm ${p.featured ? "text-white/60" : "text-mist"}`}>{p.classes} classes a month, 30 minutes each</p>
                <p className="mt-8 font-display text-5xl">{p.price ? `$${p.price}` : "Ask us"}<span className="text-base opacity-60">{p.price ? " / month" : ""}</span></p>
                <p className={`mt-3 ${p.featured ? "text-white/70" : "text-mist"}`}>{p.note}</p>
                <Link href="/free-trial" className={`btn mt-8 ${p.featured ? "btn-primary" : "btn-emerald"}`}>Start with 3 Free Classes</Link>
              </div>
            ))}
          </div>
          <p className="mt-6 text-base text-mist lg:text-sm">Family discounts are available for two or more students. Prices shown in USD; we also bill in GBP, EUR, AUD and CAD.</p>
          <div className="mt-20 grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
            <h2 className="text-4xl text-night">Every Plan Includes</h2>
            <ul className="grid gap-x-8 sm:grid-cols-2">{features.map((f) => <li key={f.title} className="border-t border-night/15 py-4 font-display text-xl text-night">{f.title}</li>)}</ul>
          </div>
        </div>
      </section>
    </>
  );
}
