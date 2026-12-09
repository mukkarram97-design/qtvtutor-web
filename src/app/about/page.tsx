import type { Metadata } from "next";
import Stats from "@/components/home/Stats";
import Testimonials from "@/components/home/Testimonials";
import PageHero from "@/components/ui/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About QTV Tutor" };

const values = [
  { title: "Spread the Light of Knowledge", text: "We began in 2011 as a small online school with one aim: make the Quran easy to learn for any Muslim, anywhere." },
  { title: "One Teacher, One Student", text: "Every class is live and one-to-one, so the tutor teaches you — not a room." },
  { title: "Tutors We Train Ourselves", text: "Every tutor is certified and trained in our own method before teaching, and senior mentors assess every new student." },
  { title: "Built for Families Abroad", text: "Classes run around the clock so children in London, Toronto or Sydney can learn after school." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero arabic="من نحن" title="Teaching the Quran Online Since 2012." lede={`${site.name} is a virtual Quran and Islamic studies institute. Over 200 tutors teach students in 50 countries, live and one-to-one.`} />
      <section data-nav-theme="light" className="bg-sage py-20 md:py-28">
        <div className="container-x grid gap-x-12 gap-y-2 md:grid-cols-2">
          {values.map((v) => (
            <div key={v.title} className="border-t border-night/15 py-8">
              <h2 className="text-3xl text-night">{v.title}</h2>
              <p className="mt-3 max-w-[48ch] text-mist">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
      <Stats />
      <Testimonials />
    </>
  );
}
