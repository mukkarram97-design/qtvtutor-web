"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { audiences, courses, nav, site, type Audience } from "@/lib/site";
import Logo from "@/components/ui/Logo";
import RubStar from "@/components/ui/RubStar";

type Menu = "courses" | "discover" | null;

export default function Header() {
  const [open, setOpen] = useState<Menu>(null);
  const [tab, setTab] = useState<Audience>("children");
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(null), setMobile(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const enter = (m: Menu) => { if (closeTimer.current) clearTimeout(closeTimer.current); setOpen(m); };
  const leave = () => { closeTimer.current = setTimeout(() => setOpen(null), 160); };

  const solid = scrolled || open !== null;
  const tabCourses = courses.filter((c) => c.audience.includes(tab));

  return (
    <header className="fixed inset-x-0 top-0 z-50" onMouseLeave={leave}>
      {/* Phone bar — hides once you scroll */}
      <div className={`hidden overflow-hidden bg-night text-[0.8rem] text-white/70 transition-all duration-500 md:block ${scrolled ? "max-h-0" : "max-h-10"}`}>
        <div className="container-x flex h-9 items-center justify-end gap-6">
          {site.phones.map((p) => (
            <a key={p.country} href={p.href} className="hover:text-gold">
              <span className="mr-1.5" aria-hidden>{p.flag}</span>{p.number}
            </a>
          ))}
        </div>
      </div>

      <div className={`transition-colors duration-500 ${solid ? "bg-night/95 shadow-[0_1px_0_rgba(201,165,74,.25)] backdrop-blur-md" : "bg-transparent"}`}>
        <div className="container-x flex h-[72px] items-center gap-8 text-white">
          <Link href="/" aria-label="QTV Tutor home" onClick={() => setOpen(null)}>
            <Logo className="h-10 rounded-lg bg-white/95 px-3 py-2" />
          </Link>

          <nav className="hidden flex-1 items-center gap-1 lg:flex" aria-label="Main">
            <NavTrigger label="Courses" active={open === "courses"} onEnter={() => enter("courses")} onToggle={() => setOpen(open === "courses" ? null : "courses")} />
            <NavTrigger label="Discover" active={open === "discover"} onEnter={() => enter("discover")} onToggle={() => setOpen(open === "discover" ? null : "discover")} />
            <NavLink href="/fees" onEnter={() => setOpen(null)}>Fees</NavLink>
            <NavLink href="/faq" onEnter={() => setOpen(null)}>FAQs</NavLink>
            <NavLink href="/contact" onEnter={() => setOpen(null)}>Contact</NavLink>
          </nav>

          <div className="ml-auto hidden items-center gap-3 lg:flex">
            <a href={site.studentLogin} className="px-3 py-2 text-sm text-white/80 hover:text-gold">Student login</a>
            <Link href="/free-trial" className="btn btn-primary">Book a free trial</Link>
          </div>

          <button
            className="ml-auto grid h-11 w-11 place-items-center rounded-full border border-white/20 lg:hidden"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            onClick={() => setMobile(!mobile)}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-0.5 w-5 bg-white transition ${mobile ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-0.5 w-5 bg-white transition ${mobile ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>

        {/* ───────── Mega menu ───────── */}
        <AnimatePresence>
          {open && (
            <motion.div
              key={open}
              initial={{ opacity: 0, y: -12, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0, y: -8, clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 hidden border-t border-gold/20 bg-night text-white shadow-2xl lg:block"
              onMouseEnter={() => enter(open)}
            >
              <div className="pattern-girih pointer-events-none absolute inset-0 opacity-60" />
              {open === "courses" ? (
                <div className="container-x relative grid grid-cols-[220px_1fr_300px] gap-10 py-10">
                  <ul className="space-y-1" role="tablist" aria-label="Course categories">
                    {audiences.map((a) => (
                      <li key={a.id}>
                        <button
                          role="tab"
                          aria-selected={tab === a.id}
                          onMouseEnter={() => setTab(a.id)}
                          onFocus={() => setTab(a.id)}
                          className={`flex w-full items-center justify-between rounded-lg px-4 py-3 text-left transition ${tab === a.id ? "bg-white/10 text-gold" : "text-white/75 hover:text-white"}`}
                        >
                          <span>{a.title}</span>
                          <span className="arabic text-lg opacity-70">{a.arabic}</span>
                        </button>
                      </li>
                    ))}
                    <li className="pt-3">
                      <Link href="/courses" className="block px-4 text-sm text-gold underline-offset-4 hover:underline" onClick={() => setOpen(null)}>
                        See all {courses.length} courses
                      </Link>
                    </li>
                  </ul>

                  <AnimatePresence mode="wait">
                    <motion.ul
                      key={tab}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.25 }}
                      className="grid grid-cols-2 content-start gap-x-8 gap-y-1"
                    >
                      {tabCourses.map((c) => (
                        <li key={c.slug}>
                          <Link href={`/courses/${c.slug}`} onClick={() => setOpen(null)} className="group block rounded-lg px-4 py-3 hover:bg-white/5">
                            <span className="flex items-baseline justify-between gap-3">
                              <span className="font-display text-lg group-hover:text-gold">{c.title}</span>
                              <span className="text-xs text-white/45">{c.level}</span>
                            </span>
                            <span className="mt-0.5 line-clamp-1 block text-sm text-white/55">{c.summary}</span>
                          </Link>
                        </li>
                      ))}
                    </motion.ul>
                  </AnimatePresence>

                  <div className="relative overflow-hidden rounded-2xl bg-emerald/90 p-6">
                    <RubStar className="absolute -right-10 -top-10 h-44 w-44 text-gold/40" />
                    <p className="arabic text-4xl text-gold-soft">اقْرَأْ</p>
                    <p className="mt-3 font-display text-2xl leading-tight">Not sure where to start?</p>
                    <p className="mt-2 text-sm text-white/80">A senior mentor will check your level for free and recommend a course.</p>
                    <Link href="/free-trial" onClick={() => setOpen(null)} className="btn btn-primary mt-5">Get a free assessment</Link>
                  </div>
                </div>
              ) : (
                <div className="container-x relative grid grid-cols-3 gap-4 py-10">
                  {nav.discover.map((d) => (
                    <Link key={d.label} href={d.href} onClick={() => setOpen(null)} className="group rounded-xl border border-white/10 p-5 transition hover:border-gold/50 hover:bg-white/5">
                      <span className="block font-display text-xl group-hover:text-gold">{d.label}</span>
                      <span className="mt-1 block text-sm text-white/60">{d.text}</span>
                    </Link>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ───────── Mobile drawer ───────── */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-[72px] z-40 overflow-y-auto bg-night px-5 pb-10 pt-4 text-white lg:hidden"
          >
            <MobileGroup title="Courses">
              {audiences.map((a) => (
                <div key={a.id} className="py-2">
                  <p className="text-sm text-gold">{a.title}</p>
                  {courses.filter((c) => c.audience.includes(a.id)).map((c) => (
                    <Link key={c.slug} href={`/courses/${c.slug}`} onClick={() => setMobile(false)} className="block py-1.5 text-white/80">{c.title}</Link>
                  ))}
                </div>
              ))}
            </MobileGroup>
            <MobileGroup title="Discover">
              {nav.discover.map((d) => (
                <Link key={d.label} href={d.href} onClick={() => setMobile(false)} className="block py-2 text-white/80">{d.label}</Link>
              ))}
            </MobileGroup>
            {[["Fees", "/fees"], ["FAQs", "/faq"], ["Contact", "/contact"]].map(([l, h]) => (
              <Link key={h} href={h} onClick={() => setMobile(false)} className="block border-b border-white/10 py-4 font-display text-2xl">{l}</Link>
            ))}
            <Link href="/free-trial" onClick={() => setMobile(false)} className="btn btn-primary mt-8 w-full">Book a free trial</Link>
            <a href={site.studentLogin} className="btn btn-ghost mt-3 w-full">Student login</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function NavTrigger({ label, active, onEnter, onToggle }: { label: string; active: boolean; onEnter: () => void; onToggle: () => void }) {
  return (
    <button
      onMouseEnter={onEnter}
      onClick={onToggle}
      aria-expanded={active}
      className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-[0.95rem] transition ${active ? "text-gold" : "text-white/85 hover:text-white"}`}
    >
      {label}
      <svg width="10" height="10" viewBox="0 0 10 10" className={`transition-transform duration-300 ${active ? "rotate-180" : ""}`} aria-hidden>
        <path d="M1 3l4 4 4-4" stroke="currentColor" fill="none" strokeWidth="1.5" />
      </svg>
    </button>
  );
}

function NavLink({ href, children, onEnter }: { href: string; children: React.ReactNode; onEnter: () => void }) {
  return (
    <Link href={href} onMouseEnter={onEnter} className="rounded-full px-4 py-2 text-[0.95rem] text-white/85 transition hover:text-white">
      {children}
    </Link>
  );
}

function MobileGroup({ title, children }: { title: string; children: React.ReactNode }) {
  const [o, setO] = useState(false);
  return (
    <div className="border-b border-white/10">
      <button onClick={() => setO(!o)} aria-expanded={o} className="flex w-full items-center justify-between py-4 font-display text-2xl">
        {title}<span className={`text-gold transition ${o ? "rotate-45" : ""}`}>+</span>
      </button>
      <AnimatePresence initial={false}>
        {o && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden pb-3">
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
