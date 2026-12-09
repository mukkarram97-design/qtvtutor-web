"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { audiences, courses, nav, site, type Audience } from "@/lib/site";
import Logo from "@/components/ui/Logo";
import AnimatedMark from "@/components/ui/AnimatedMark";

type Menu = "courses" | "discover" | null;

export default function Header() {
  const [open, setOpen] = useState<Menu>(null);
  const [tab, setTab] = useState<Audience>("children");
  // `past` flips at p = 0.5 and only switches hover tints / menu placement; everything visible is driven by --p.
  const [past, setPast] = useState(false);
  const hdr = useRef<HTMLElement>(null);
  const pRef = useRef(0);
  const [mobile, setMobile] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Auto contrast: "dark" or "light", from the [data-nav-theme] surface under the pill.
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const pathname = usePathname();

  // Scroll progress p: 0 at the top → 1 after 140px, written to a CSS variable once per frame.
  // --p drives shape only (inset, offset, radius, glass, rim). Colour comes from the theme under the pill (below).
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / 140));
      if (p === pRef.current && hdr.current?.style.getPropertyValue("--p")) return;
      pRef.current = p;
      hdr.current?.style.setProperty("--p", p.toFixed(4));
      setPast((was) => (was !== p > 0.5 ? p > 0.5 : was));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    // Pill geometry for the current width (read once per resize, used by transforms only)
    const measure = () => {
      const h = hdr.current; if (!h) return;
      const W = document.documentElement.clientWidth;
      const md = W >= 768;
      const pillW = Math.min(W - 24, 1180);
      const px0 = md ? 32 : 20, px1 = md ? 20 : 16;
      const pad0 = Math.max(px0, (W - 1240) / 2 + px0); // .container-x content edge
      h.style.setProperty("--pw", `${pillW}px`);
      h.style.setProperty("--sx0", (W / pillW).toFixed(5));
      h.style.setProperty("--dx", `${((W - pillW) / 2 + px1 - pad0).toFixed(2)}px`);
    };
    const onResize = () => { measure(); onScroll(); };
    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); cancelAnimationFrame(raf); };
  }, []);

  // Which surface is under the pill? An IntersectionObserver watches a 1px band through the pill's centre; whenever a
  // [data-nav-theme] element crosses it, five points across the pill are hit-tested (elementsFromPoint respects stacking,
  // so the ClassroomDemo curtain wins over the pinned hero beneath it) and the majority sets data-theme on <header>.
  // CSS crossfades --ink over .35s: colour and opacity only, no layout change.
  useEffect(() => {
    const h = hdr.current; if (!h) return;
    const BAND = 44; // px from the top: centre of the floating pill
    let raf = 0, settle: ReturnType<typeof setTimeout> | undefined;
    const resolve = () => {
      raf = 0;
      let dark = 0, n = 0;
      for (const f of [0.1, 0.3, 0.5, 0.7, 0.9]) {
        const el = document.elementsFromPoint(window.innerWidth * f, BAND).find((e) => !h.contains(e));
        const t = el?.closest("[data-nav-theme]")?.getAttribute("data-nav-theme");
        if (t) { n++; if (t === "dark") dark++; }
      }
      const next = n === 0 || dark * 2 >= n ? "dark" : "light";
      if (h.dataset.theme !== next) { h.dataset.theme = next; setTheme(next); }
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(resolve); };
    let io: IntersectionObserver | null = null;
    const observe = () => {
      io?.disconnect();
      io = new IntersectionObserver(schedule, { rootMargin: `-${BAND}px 0px -${Math.max(0, window.innerHeight - BAND - 1)}px 0px`, threshold: 0 });
      document.querySelectorAll("[data-nav-theme]").forEach((el) => io!.observe(el));
      schedule();
    };
    // safety net for surfaces that change under the pill without crossing the band (e.g. cards resizing sideways)
    const onScroll = () => { clearTimeout(settle); settle = setTimeout(schedule, 120); };
    observe();
    window.addEventListener("resize", observe);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("qtv:splash-done", schedule);
    return () => {
      io?.disconnect(); cancelAnimationFrame(raf); clearTimeout(settle);
      window.removeEventListener("resize", observe);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("qtv:splash-done", schedule);
    };
  }, [pathname]);

  // Refraction: Chromium (desktop) only, and only where backdrop-filter accepts an SVG filter. Everyone else gets plain blur.
  useEffect(() => {
    const brands = (navigator as Navigator & { userAgentData?: { brands?: { brand: string }[] } }).userAgentData?.brands ?? [];
    const chromium = brands.some((b) => b.brand === "Chromium");
    const ok = chromium && CSS.supports("backdrop-filter", "url(#nav-refraction) blur(16px)") && matchMedia("(pointer: fine)").matches;
    hdr.current?.classList.toggle("nav-refract", ok);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(null), setMobile(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const enter = (m: Menu) => { if (closeTimer.current) clearTimeout(closeTimer.current); setOpen(m); };
  const leave = () => { closeTimer.current = setTimeout(() => setOpen(null), 160); };

  // Ink text + colour logo over light surfaces; the drawer keeps everything white on dark.
  const light = theme === "light" && !mobile;
  const tabCourses = courses.filter((c) => c.audience.includes(tab));

  return (
    <header ref={hdr} data-theme="dark" data-drawer={mobile ? "" : undefined} className="nav-hdr fixed inset-x-0 top-0 z-50" onMouseLeave={leave}>
      {/* Refraction for the glass (Chromium only, see .nav-refract in globals.css) */}
      <svg aria-hidden width="0" height="0" className="absolute"><filter id="nav-refraction" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.008 0.02" numOctaves="2" seed="7" result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale="6" xChannelSelector="R" yChannelSelector="G" /></filter></svg>
      {/* Only this wrapper moves: a transform on <header> itself would trap the fixed mobile drawer inside it. */}
      <div className="nav-move relative z-50">
      {/* Phone bar: the whole header slides up by its height as p → 1 (transform, no height animation) */}
      <div className="nav-phone hidden bg-night text-[0.8rem] text-white/70 md:block">
        <div className="container-x flex h-9 items-center justify-end gap-6 max-lg:h-11">
          {site.phones.map((p) => (
            <a key={p.country} href={p.href} className="inline-flex items-center hover:text-gold max-lg:min-h-11">
              <span className="mr-1.5" aria-hidden>{p.flag}</span>{p.number}
            </a>
          ))}
        </div>
      </div>

      {/* Bar: full-width at top, becomes a floating light-glass pill. Every visible property interpolates from --p.
          The bar's layout box never changes (no layout shift): the pill is one background layer moved by transform,
          and the logo / button groups slide with translateX. */}
      {/* z-50: stays above the mobile drawer (z-40) so the close button can be tapped */}
      <div className="relative z-50">
        <div className="nav-shell relative">
        <span aria-hidden className="nav-bg pointer-events-none">
          {/* dark backing while a mega menu is open at the top of the page */}
          <span className={`absolute inset-0 rounded-[inherit] bg-night/95 transition-opacity duration-300 ${open && !past ? "opacity-100" : "opacity-0"}`} />
          <span className="nav-liquid absolute inset-0 overflow-hidden rounded-[inherit]"><span /></span>{/* specular sheen */}
        </span>
        <div className="nav-row relative flex h-full items-center gap-8">
          <Link href="/" aria-label="QTV Tutor home" onClick={() => setOpen(null)} className="nav-l flex min-h-11 shrink-0 items-center">
            {/* white and colour logos stacked, cross-faded by --ink (data-theme) */}
            <span className="nav-logo relative block">
              <Logo variant="white" className="nav-logo-white h-full" />
              <Logo variant="color" className="nav-logo-color absolute inset-0 h-full" />
            </span>
          </Link>

          <nav className="nav-c hidden flex-1 items-center justify-center gap-0.5 lg:flex" aria-label="Main" onMouseLeave={() => setHover(null)}>
            <NavTrigger light={light} label="Courses" hover={hover} setHover={setHover} active={open === "courses"} onEnter={() => enter("courses")} onToggle={() => setOpen(open === "courses" ? null : "courses")} />
            <NavTrigger light={light} label="Discover" hover={hover} setHover={setHover} active={open === "discover"} onEnter={() => enter("discover")} onToggle={() => setOpen(open === "discover" ? null : "discover")} />
            <NavLink light={light} href="/fees" label="Fees" hover={hover} setHover={setHover} onEnter={() => setOpen(null)} />
            <NavLink light={light} href="/faq" label="FAQs" hover={hover} setHover={setHover} onEnter={() => setOpen(null)} />
            <NavLink light={light} href="/contact" label="Contact" hover={hover} setHover={setHover} onEnter={() => setOpen(null)} />
          </nav>

          <div className="nav-r ml-auto hidden items-center gap-3 lg:flex">
            <a href={site.studentLogin} className={`nav-login whitespace-nowrap px-3 py-2 text-sm transition-colors ${light ? "hover:text-brand-green" : "hover:text-gold"}`}>Student Login</a>
            <Link href="/free-trial" className="btn btn-primary shine whitespace-nowrap py-3">Get 3 Free Classes</Link>
          </div>

          <button
            className="nav-burger nav-r ml-auto grid h-11 w-11 place-items-center rounded-[10px] border lg:hidden"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            onClick={() => setMobile(!mobile)}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-0.5 w-5 bg-current transition ${mobile ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-0.5 w-5 bg-current transition ${mobile ? "top-1.5 -rotate-45" : "top-3"}`} />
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
              className={`absolute left-1/2 hidden w-[min(1180px,calc(100vw-24px))] -translate-x-1/2 overflow-hidden border border-white/10 bg-night/95 text-white shadow-[0_40px_80px_-20px_rgba(0,0,0,.6)] backdrop-blur-2xl lg:block ${past ? "mt-2 rounded-2xl" : "rounded-b-2xl"}`}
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
                        See All {courses.length} Courses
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
                    <AnimatedMark variant="gold" mode="mount" className="pointer-events-none absolute -bottom-8 -right-10 h-36 w-44 opacity-30" />
                    <p className="arabic text-4xl text-gold-soft">اقْرَأْ</p>
                    <p className="mt-3 font-display text-2xl leading-tight">Not Sure Where to Start?</p>
                    <p className="mt-2 text-sm text-white/80">A senior mentor will check your level for free and recommend a course.</p>
                    <Link href="/free-trial" onClick={() => setOpen(null)} className="btn btn-primary mt-5">Get a Free Assessment</Link>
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
            <Link href="/free-trial" onClick={() => setMobile(false)} className="btn btn-primary mt-8 w-full">Get 3 Free Classes</Link>
            <a href={site.studentLogin} className="btn btn-ghost mt-3 w-full">Student Login</a>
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
      // translucent white fill only: no backdrop-filter on anything that moves inside the pill
      className={`absolute inset-0 -z-10 rounded-[10px] ${light ? "bg-white/45" : "bg-white/15"}`} />
  ) : null;
}

function NavTrigger({ label, active, onEnter, onToggle, hover, setHover, light }: { label: string; active: boolean; onEnter: () => void; onToggle: () => void; light?: boolean } & HoverProps) {
  return (
    <button
      onMouseEnter={() => { onEnter(); setHover(label); }}
      onFocus={() => setHover(label)}
      onClick={onToggle}
      aria-expanded={active}
      className={`relative isolate flex items-center gap-1.5 rounded-[10px] px-4 py-2 text-[1rem] transition-colors ${active ? (light ? "text-brand-green" : "text-gold") : light ? "hover:text-brand-green" : "hover:text-white"}`}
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
      className={`relative isolate rounded-[10px] px-4 py-2 text-[1rem] transition-colors ${light ? "hover:text-brand-green" : "hover:text-white"}`}>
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
