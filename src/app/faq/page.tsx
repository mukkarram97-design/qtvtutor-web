import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import FaqList from "@/components/ui/FaqList";
import { faqs } from "@/lib/site";

export const metadata: Metadata = { title: "Frequently asked questions" };

export default function FaqPage() {
  const jsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <>
      <PageHero arabic="أسئلة" title="Questions Families Ask Us." />
      <section data-nav-theme="light" className="bg-sage py-20 md:py-28"><div className="container-x max-w-3xl"><FaqList /></div></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
