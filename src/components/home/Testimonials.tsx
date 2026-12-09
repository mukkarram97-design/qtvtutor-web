import Link from "next/link";
import { site, testimonials } from "@/lib/site";

export default function Testimonials() {
  const row = [...testimonials, ...testimonials];
  return (
    <section data-nav-theme="dark" id="stories" className="overflow-hidden bg-night py-24 text-white md:py-32">
      <div className="container-x flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 className="max-w-[14ch] h-section">What Families Tell Us.</h2>
        <Link href={site.trustpilot} target="_blank" rel="noopener" className="btn btn-ghost self-start text-white md:self-auto">Read Our Trustpilot Reviews</Link>
      </div>
      <div className="mt-14 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="marquee flex w-max gap-5 hover:[animation-play-state:paused]">
          {row.map((t, i) => (
            <li key={i} className="w-[340px] shrink-0 rounded-[24px] border border-white/10 bg-white/[0.04] p-7 md:w-[420px]" aria-hidden={i >= testimonials.length}>
              <p className="font-display text-xl leading-snug md:text-2xl">“{t.quote}”</p>
              <p className="mt-6 text-sm text-gold-soft">{t.name}, {t.place}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
