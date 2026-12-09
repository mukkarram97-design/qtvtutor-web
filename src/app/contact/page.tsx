import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import TrialForm from "@/components/ui/TrialForm";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact us" };

export default function ContactPage() {
  return (
    <>
      <PageHero arabic="تواصل" title="We Answer Every Day, Around the Clock." lede="Call the number for your country, message us on WhatsApp, or leave your details and we’ll reach you." />
      <section data-nav-theme="light" className="bg-sage py-20 md:py-28">
        <div className="container-x grid gap-14 md:grid-cols-[1fr_1.2fr]">
          <div>
            <ul className="divide-y divide-night/15 border-y border-night/15">
              {site.phones.map((p) => (
                <li key={p.country}><a href={p.href} className="flex items-center justify-between py-5 hover:text-emerald"><span className="text-mist"><span aria-hidden className="mr-2">{p.flag}</span>{p.country}</span><span className="font-display text-2xl text-night">{p.number}</span></a></li>
              ))}
            </ul>
            <a href={site.whatsapp} className="btn mt-8 bg-[#25D366] text-white hover:brightness-95">Message Us on WhatsApp</a>
            <p className="mt-6 text-mist">Email: <a className="text-night underline" href={`mailto:${site.email}`}>{site.email}</a></p>
          </div>
          <div className="rounded-[28px] bg-white p-7 md:p-10"><TrialForm /></div>
        </div>
      </section>
    </>
  );
}
