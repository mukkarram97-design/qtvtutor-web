import Link from "next/link";
import { courses, site } from "@/lib/site";
import Logo from "@/components/ui/Logo";
import SocialIcon from "@/components/ui/SocialIcons";

const learn: [string, string][] = [
  ["About", "/about"],
  ["How it works", "/#how-it-works"],
  ["Fees", "/fees"],
  ["FAQs", "/faq"],
  ["Free assessment", "/free-trial"],
  ["Become a tutor", "/contact?topic=careers"],
];

// 44px tall on touch screens, a little tighter from lg.
const link = "inline-flex min-h-11 min-w-11 items-center leading-snug text-white/65 transition-colors hover:text-gold lg:min-h-0 lg:py-1.5";

const legal = "inline-flex min-h-11 items-center text-ink transition-colors hover:text-brand-green lg:min-h-0 lg:py-1.5";

export default function Footer() {
  const year = new Date().getFullYear();
  const socials = [...site.social, { name: "WhatsApp", href: site.whatsapp }];

  return (
    <footer className="relative overflow-hidden bg-[#08130f] text-base text-white/65">
      {/* Glow + texture */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(60%_45%_at_0%_100%,rgba(29,154,116,.22),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_45%_at_100%_100%,rgba(124,58,237,.22),transparent_70%)]" />
        <div className="pattern-girih absolute inset-0 opacity-30" />
      </div>

      <div className="container-x relative pt-20 md:pt-24">
        {/* A) Top grid */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5 lg:gap-10">
          <div>
            <Link href="/" aria-label="QTV Tutor home" className="inline-flex min-h-11 items-center">
              <Logo variant="white" className="h-10" />
            </Link>
            <p className="mt-6 max-w-[30ch] text-white/75">One-to-one Quran classes for every age, since {site.founded}.</p>
            <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="QTV Tutor on social media">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener" aria-label={s.name === "WhatsApp" ? "Chat with us on WhatsApp" : `QTV Tutor on ${s.name}`}
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/75 transition duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-gold motion-reduce:hover:translate-y-0">
                    <SocialIcon name={s.name} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Courses">
            <h2 className="text-lg text-white">Courses</h2>
            <ul className="mt-4">
              {courses.slice(0, 6).map((c) => <li key={c.slug}><Link href={`/courses/${c.slug}`} className={link}>{c.title}</Link></li>)}
              <li><Link href="/courses" className={`${link} font-semibold !text-gold-soft hover:!text-gold`}>All courses →</Link></li>
            </ul>
          </nav>

          <nav aria-label="Learn with QTV">
            <h2 className="text-lg text-white">Learn with QTV</h2>
            <ul className="mt-4">
              {learn.map(([l, h]) => <li key={h}><Link href={h} className={link}>{l}</Link></li>)}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="text-lg text-white">Contact</h2>
            <p className="mt-4 flex items-center gap-2.5 text-white/80">
              <span className="relative flex h-2.5 w-2.5" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald" />
              </span>
              Classes 24/7 in every time zone
            </p>
            <ul className="mt-3 grid sm:grid-cols-2 sm:gap-x-6 md:grid-cols-1">
              {site.phones.map((p) => (
                <li key={p.country}>
                  <a href={p.href} className={`${link} gap-2.5`}>
                    <span aria-hidden className="text-lg leading-none">{p.flag}</span>
                    <span><span className="text-white/85">{p.country}</span> <span className="whitespace-nowrap">{p.number}</span></span>
                  </a>
                </li>
              ))}
              <li>
                <a href={site.whatsapp} target="_blank" rel="noopener" className={`${link} gap-2.5`}>
                  <span className="text-[#25D366]"><SocialIcon name="WhatsApp" size={18} /></span>
                  <span><span className="text-white/85">WhatsApp</span> <span className="whitespace-nowrap">+92 21-111-279-111</span></span>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className={`${link} gap-2.5`}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
                  {site.email}
                </a>
              </li>
            </ul>
            <a href={site.studentLogin} className="btn mt-5 border border-white/20 text-white hover:border-gold hover:text-gold">Student login</a>
          </div>
        </div>

        {/* B) Hadith — Sahih al-Bukhari 5027 */}
        <figure className="mx-auto mt-20 max-w-2xl text-center">
          <p lang="ar" className="arabic text-gradient-gold text-[clamp(1.75rem,4vw,2.5rem)] leading-[1.7]">خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ</p>
          <figcaption className="mt-2 text-white/60">
            “The best of you are those who learn the Quran and teach it.” <cite className="whitespace-nowrap not-italic text-white/45">Sahih al-Bukhari 5027</cite>
          </figcaption>
        </figure>

      </div>

      {/* C) Light closing band: the full-colour logo rising out of the dark footer.
          pb-40 keeps the sticky bar and the WhatsApp / Ustadh buttons clear of the legal links. */}
      <div className="relative mt-16 overflow-hidden rounded-t-[32px] bg-[linear-gradient(180deg,#EEF3EE,#FFFFFF)] text-ink md:mt-20">
        <div aria-hidden className="pattern-girih-brand pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative px-[4vw] pb-40 pt-14 md:pt-20">
          <Link href="/" aria-label="QTV Tutor home" className="mx-auto block w-[min(92vw,1100px)] max-w-full rounded-2xl">
            <Logo variant="color" animated className="h-auto w-full" />
          </Link>
          <div className="mx-auto mt-12 flex w-full max-w-[1100px] flex-col gap-1 border-t border-ink/10 pt-6 text-ink/80 md:mt-16 md:flex-row md:items-center md:justify-between md:gap-4">
            <p>© {year} QTV Tutor. All rights reserved.</p>
            <ul className="flex flex-wrap items-center gap-x-6">
              <li><Link href="/privacy" className={legal}>Privacy policy</Link></li>
              <li><Link href="/terms" className={legal}>Terms</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
