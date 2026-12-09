import Link from "next/link";
import { courses, site } from "@/lib/site";
import Logo from "@/components/ui/Logo";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night text-white/75">
      <div className="pattern-girih absolute inset-0 opacity-50" />
      <div className="container-x relative grid gap-12 py-20 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo className="h-11 rounded-md bg-white/95 px-2 py-1" />
          <p className="mt-6 max-w-xs text-base lg:text-sm">One-to-one live Quran, Tajweed, Arabic and Islamic studies classes for children and adults. Teaching online since {site.founded}.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {site.social.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener" className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/15 px-4 text-sm hover:border-gold hover:text-gold lg:min-h-0 lg:min-w-0 lg:px-3 lg:py-1.5 lg:text-xs">{s.name}</a>
            ))}
          </div>
        </div>
        <FooterCol title="Popular courses" links={courses.slice(0, 6).map((c) => [c.title, `/courses/${c.slug}`])} />
        <FooterCol title="QTV Tutor" links={[["About us", "/about"], ["How it works", "/#how-it-works"], ["Fees", "/fees"], ["FAQs", "/faq"], ["Free assessment", "/free-trial"], ["Become a tutor", "/contact?topic=careers"]]} />
        <div>
          <p className="font-display text-lg text-white">Talk to us</p>
          <ul className="mt-2 text-base lg:mt-4 lg:space-y-2 lg:text-sm">
            {site.phones.map((p) => (
              <li key={p.country}><a href={p.href} className="inline-flex min-h-11 min-w-11 items-center hover:text-gold lg:min-h-0">{p.country} · {p.number}</a></li>
            ))}
            <li><a href={site.whatsapp} className="inline-flex min-h-11 min-w-11 items-center hover:text-gold lg:min-h-0">WhatsApp +92 21-111-279-111</a></li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col gap-1 py-6 text-base md:flex-row md:gap-3 lg:text-xs md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} QTV Tutor. All rights reserved.</p>
          <div className="flex gap-5"><Link href="/privacy" className="inline-flex min-h-11 items-center lg:min-h-0">Privacy policy</Link><Link href="/terms" className="inline-flex min-h-11 items-center lg:min-h-0">Terms & conditions</Link></div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="font-display text-lg text-white">{title}</p>
      <ul className="mt-2 text-base lg:mt-4 lg:space-y-2 lg:text-sm">
        {links.map(([l, h]) => <li key={h}><Link href={h} className="inline-flex min-h-11 min-w-11 items-center hover:text-gold lg:min-h-0">{l}</Link></li>)}
      </ul>
    </div>
  );
}
