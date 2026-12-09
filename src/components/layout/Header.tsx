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
  const [hover, setHover] = useState<string | null>(null);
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
  // Scrolled pill is light glass: logo in its real colours, ink text. Top of page and drawer stay dark/white.
  const light = scrolled && !mobile;
  const tabCourses = courses.filter((c) => c.audience.includes(tab));

  return (
    <header className="fixed inset-x-0 top-0 z-50" onMouseLeave={leave}>
      {/* Phone bar — hides once you scroll */}
      <div className={`hidden overflow-hidden bg-night text-[0.8rem] text-white/70 transition-all duration-500 md:block ${scrolled ? "max-h-0" : "max-h-10 max-lg:max-h-11"}`}>
        <div className="container-x flex h-9 items-center justify-end gap-6 max-lg:h-11">
          {site.phones.map((p) => (
            <a key={p.country} href={p.href} className="inline-flex items-center hover:text-gold max-lg:min-h-11">
              <span className="mr-1.5" aria-hidden>{p.flag}</span>{p.number}
            </a>
          ))}
        </div>
      </div>

      {/* Bar: full-width at top, detaches into a floating liquid-glass pill on scroll */}
      {/* z-50: stays above the mobile drawer (z-40) so the close button can be tapped */}
      <div className={`relative z-50 transition-[padding] duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${scrolled ? "px-3 pt-3" : "px-0 pt-0"}`}>
        <div
          className={`nav-shell relative mx-auto transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
            scrolled
              ? `max-w-[1180px] rounded-2xl ${light ? "nav-glass-light" : "nav-glass"}`
              : `max-w-[100vw] rounded-none ${open ? "bg-night/95 backdrop-blur-md" : "bg-transparent"}`
          }`}
        >
        {scrolled && <span aria-hidden className="nav-liquid pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"><span /></span>}
        <div className={`relative flex items-center gap-8 transition-all duration-700 ${light ? "text-ink" : "text-white"} ${scrolled ? "h-[64px] px-4 md:px-5" : "container-x h-[76px]"}`}>
          <Link href="/" aria-label="QTV Tutor home" onClick={() => setOpen(null)} className="flex min-h-11 shrink-0 items-center">
            <Logo variant={light ? "color" : "white"} className={`transition-[height] duration-500 max-md:!h-8 ${scrolled ? "h-[34px]" : "h-10"}`} />
          </Link>

          <nav className="hidden flex-1 items-center justify-center gap-0.5 lg:flex" aria-label="Main" onMouseLeave={() => setHover(null)}>
            <NavTrigger light={light} label="Courses" hover={hover} setHover={setHover} active={open === "courses"} onEnter={() => enter("courses")} onToggle={() => setOpen(open === "courses" ? null : "courses")} />
            <NavTrigger light={light} label="Discover" hover={hover} setHover={setHover} active={open === "discover"} onEnter={() => enter("discover")} onToggle={() => setOpen(open === "discover" ? null : "discover")} />
            <NavLink light={light} href="/fees" label="Fees" hover={hover} setHover={setHover} onEnter={() => setOpen(null)} />
            <NavLink light={light} href="/faq" label="FAQs" hover={hover} setHover={setHover} onEnter={() => setOpen(null)} />
            <NavLink light={light} href="/contact" label="Contact" hover={hover} setHover={setHover} onEnter={() => setOpen(null)} />
          </nav>

          <div className="ml-auto hidden items-center gap-3 lg:flex">
            <a href={site.studentLogin} className={`px-3 py-2 text-sm transition-colors ${light ? "text-ink hover:text-brand-green" : "text-white/80 hover:text-gold"}`}>Student login</a>
            <Link href="/free-trial" className="btn btn-primary shine py-3">Get 3 free classes</Link>
          </div>

          <button
            className={`ml-auto grid h-11 w-11 place-items-center rounded-[10px] border transition-colors lg:hidden ${light ? "border-ink/20" : "border-white/20"}`}
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            onClick={() => setMobile(!mobile)}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-0.5 w-5 transition ${light ? "bg-ink" : "bg-white"} ${mobile ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-0.5 w-5 transition ${light ? "bg-ink" : "bg-white"} ${mobile ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>

        </div>
        {/* ───────── Mega menu (floats under the bar) ───────── */}
        <AnimatePresence>
          {open && (
            <motion.div
              key={open}
              initial={{ opacity: 0, y: -12, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0, y: -8, clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute left-1/2 hidden w-[min(1180px,calc(100vw-24px))] -translate-x-1/2 overflow-hidden border border-white/10 bg-night/95 text-white shadow-[0_40px_80px_-20px_rgba(0,0,0,.6)] backdrop-blur-2xl lg:block ${scrolled ? "mt-2 rounded-2xl" : "rounded-b-2xl"}`}
              onMouseEnter={() => enter(open)}
            >
              <div className="pattern-girih pointer-events-none absolute inset-0 opacity-60" />
              {open === "courses" ? (
                <div className="relative grid grid-cols-[220px_1fr_300px] gap-10 p-8">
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
                <div className="relative grid grid-cols-3 gap-4 p-8">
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
            className="fixed inset-0 z-40 overflow-y-auto bg-night px-5 pb-10 pt-28 text-white lg:hidden"
          >
            <MobileGroup title="Courses">
              {audiences.map((a) => (
                <div key={a.id} className="py-2">
                  <p className="text-sm text-gold">{a.title}</p>
                  {courses.filter((c) => c.audience.includes(a.id)).map((c) => (
                    <Link key={c.slug} href={`/courses/${c.slug}`} onClick={() => setMobile(false)} className="flex min-h-11 items-center text-white/80">{c.title}</Link>
                  ))}
                </div>
              ))}
            </MobileGroup>
            <MobileGroup title="Discover">
              {nav.discover.map((d) => (
                <Link key={d.label} href={d.href} onClick={() => setMobile(false)} className="flex min-h-11 items-center text-white/80">{d.label}</Link>
              ))}
            </MobileGroup>
            {[["Fees", "/fees"], ["FAQs", "/faq"], ["Contact", "/contact"]].map(([l, h]) => (
              <Link key={h} href={h} onClick={() => setMobile(false)} className="block border-b border-white/10 py-4 font-display text-2xl">{l}</Link>
            ))}
            <Link href="/free-trial" onClick={() => setMobile(false)} className="btn btn-primary mt-8 w-full">Get 3 free classes</Link>
            <a href={site.studentLogin} className="btn btn-ghost mt-3 w-full">Student login</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

type HoverProps = { hover: string | null; setHover: (v: string | null) => void };

/** The liquid pill slides between links with a springy morph. */
function Liquid({ show, light }: { show: boolean; light?: boolean }) {
  return show ? (
    <motion.span layoutId="nav-liquid" transition={{ type: "spring", stiffness: 380, damping: 28, mass: 0.8 }}
      className={`absolute inset-0 -z-10 rounded-[10px] ${light
        ? "bg-brand-green/8 shadow-[inset_0_1px_0_rgba(255,255,255,.8),0_6px_16px_-8px_rgba(3,80,49,.35)]"
        : "bg-[linear-gradient(135deg,rgba(255,255,255,.16),rgba(255,255,255,.06))] shadow-[inset_0_1px_0_rgba(255,255,255,.25),0_8px_20px_-8px_rgba(124,58,237,.6)]"}`} />
  ) : null;
}

function NavTrigger({ label, active, onEnter, onToggle, hover, setHover, light }: { label: string; active: boolean; onEnter: () => void; onToggle: () => void; light?: boolean } & HoverProps) {
  return (
    <button
      onMouseEnter={() => { onEnter(); setHover(label); }}
      onFocus={() => setHover(label)}
      onClick={onToggle}
      aria-expanded={active}
      className={`relative isolate flex items-center gap-1.5 rounded-[10px] px-4 py-2 text-[1rem] transition-colors ${active ? (light ? "text-brand-green" : "text-gold") : light ? "text-ink hover:text-brand-green" : "text-white/85 hover:text-white"}`}
    >
      <Liquid show={hover === label} light={light} />
      {label}
      <svg width="10" height="10" viewBox="0 0 10 10" className={`transition-transform duration-300 ${active ? "rotate-180" : ""}`} aria-hidden>
        <path d="M1 3l4 4 4-4" stroke="currentColor" fill="none" strokeWidth="1.5" />
      </svg>
    </button>
  );
}

function NavLink({ href, label, onEnter, hover, setHover, light }: { href: string; label: string; onEnter: () => void; light?: boolean } & HoverProps) {
  return (
    <Link href={href} onMouseEnter={() => { onEnter(); setHover(label); }} onFocus={() => setHover(label)}
      className={`relative isolate rounded-[10px] px-4 py-2 text-[1rem] transition-colors ${light ? "text-ink hover:text-brand-green" : "text-white/85 hover:text-white"}`}>
      <Liquid show={hover === label} light={light} />
      {label}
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
