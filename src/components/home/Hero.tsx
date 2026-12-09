"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import LogoMark from "@/components/ui/LogoMark";
import { markEnter } from "@/lib/markMotion";

/**
 * Signature moment, v3.
 * Load (after the splash): the QTV mark draws itself in gold line work behind اقْرَأْ while it turns into place,
 *   its soft fill fades in, اقْرَأْ stroke-draws then fills, the headline, copy and glass cards follow,
 *   then the mark breathes and its glow pulses.
 * Mouse (desktop): depth parallax. Mark 0.6×, Iqra 1×, cards by their data-depth.
 * Scroll (pinned, no spacer): ClassroomDemo slides up over the hero like a curtain while the mark zooms
 *   through the screen (rotate 120°, scale 6), Iqra grows and fades, the headline lifts away and the cards fly apart.
 *   Transform and opacity only.
 * Optional video: /public/video/hero.mp4 (Higgsfield loop).
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  // Phones: the WhatsApp / Ustadh buttons (.float-ui) would sit on the hero CTAs, so they wait until the hero is scrolled past.
  useEffect(() => {
    const html = document.documentElement;
    const onScroll = () => html.toggleAttribute("data-hero-visible", window.scrollY < window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); html.removeAttribute("data-hero-visible"); };
  }, []);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    if (prefersReducedMotion()) {
      // [data-reveal] is visible under reduced motion (CSS); make sure nothing stays hidden either way.
      gsap.set(q("[data-reveal]"), { autoAlpha: 1 });
      // Final state, no movement: mark drawn and filled (its default), Iqra filled.
      gsap.set(q(".iqra-text"), { attr: { "fill-opacity": 1 }, strokeDashoffset: 0 });
      return;
    }

    // Idle motion, started once the entrance has landed.
    let idle: gsap.core.Tween[] = [];
    const startIdle = () => {
      idle = [
        gsap.fromTo(q(".hero-mark-idle"), { scale: 1, rotate: -2 }, { scale: 1.02, rotate: 2, duration: 5, ease: "sine.inOut", yoyo: true, repeat: -1, force3D: true }),
        gsap.to(q(".hero-glow"), { autoAlpha: 0.6, duration: 3, ease: "sine.inOut", yoyo: true, repeat: -1 }),
      ];
      if (!live) idle.forEach((t) => t.pause());
    };
    // Off-screen (curtain fully closed) the idle loop pauses and will-change is dropped, so the hero costs nothing.
    let live = true;
    const setLive = (on: boolean) => {
      live = on;
      root.current?.classList.toggle("hero-live", on);
      idle.forEach((t) => (on ? t.resume() : t.pause()));
    };
    setLive(true);

    // Wait for the homepage splash (if any) before playing the intro.
    const tl = gsap.timeline({ defaults: { ease: "expo.out" }, paused: true });
    const splashActive = !!document.querySelector("[data-splash]") && !(window as unknown as { __qtvSplashDone?: boolean }).__qtvSplashDone;
    const play = () => tl.play();
    if (splashActive) window.addEventListener("qtv:splash-done", play, { once: true }); else tl.play();

    tl.add(markEnter(q(".hero-mark-idle")[0]), 0)                       // 1–2. lines draw + turn/scale in; fill at 0.8s
      .fromTo(q(".hero-glow"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6, ease: "power1.out" }, 0)
      .fromTo(q(".iqra-text"), { strokeDashoffset: 1400 }, { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut" }, 0.6) // 3.
      .to(q(".iqra-text"), { attr: { "fill-opacity": 1 }, duration: 1.2, ease: "power1.out" }, 2.4)
      // Explicit start values (fromTo): the first rendered frame is always the start state, never the CSS state.
      .fromTo(q("[data-line]"), { yPercent: 150, rotate: 4, autoAlpha: 1 }, { yPercent: 0, rotate: 0, autoAlpha: 1, duration: 1.3, stagger: 0.09 }, 0.6)  // 4.
      .fromTo(q(".hero-fade"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, 1.1)
      .fromTo(q(".float-card"), { autoAlpha: 0, y: 60, scale: 0.85, rotate: (i) => (i % 2 ? 8 : -8) }, { autoAlpha: 1, y: 0, scale: 1, rotate: 0, duration: 1.4, stagger: 0.12 }, 1.2)
      .call(startIdle, [], 2.1);                                         // 5.

    const mm = gsap.matchMedia();

    // Mouse depth parallax: desktop with a real pointer only. quickTo keeps it to one tween per axis.
    mm.add("(min-width: 1024px) and (pointer: fine)", () => {
      const mx = gsap.quickTo(q(".hero-mark-mouse"), "x", { duration: 1, ease: "power3.out" });
      const my = gsap.quickTo(q(".hero-mark-mouse"), "y", { duration: 1, ease: "power3.out" });
      const ix = gsap.quickTo(q(".iqra-mouse"), "x", { duration: 0.8, ease: "power3.out" });
      const iy = gsap.quickTo(q(".iqra-mouse"), "y", { duration: 0.8, ease: "power3.out" });
      const cards = q(".float-card") as HTMLElement[];
      const bx = gsap.quickTo(q(".hero-blobs"), "x", { duration: 2, ease: "power2.out" });
      const by = gsap.quickTo(q(".hero-blobs"), "y", { duration: 2, ease: "power2.out" });
      const onMove = (e: MouseEvent) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 40;
        const y = (e.clientY / window.innerHeight - 0.5) * 30;
        mx(x * 0.6); my(y * 0.6);
        ix(x); iy(y);
        cards.forEach((c) => {
          const d = Number(c.dataset.depth || 1);
          gsap.to(c, { x: x * d, y: y * d, rotateY: x / 4, rotateX: -y / 3, duration: 1.2, ease: "power3.out", overwrite: "auto" });
        });
        bx(x * 1.5); by(y * 2); // the container moves; each .blob keeps its own CSS drift
      };
      window.addEventListener("mousemove", onMove);
      return () => window.removeEventListener("mousemove", onMove);
    });

    // Curtain exit: the hero stays pinned (no spacer) while ClassroomDemo (z-10) scrolls up over it.
    // The curtain covers from the first pixel of scroll, so there is never a frame with nothing on screen.
    mm.add({ mobile: "(max-width: 767px)", desktop: "(min-width: 768px)" }, (ctx) => {
      const mobile = !!ctx.conditions?.mobile;
      // Every tween states its start values (fromTo, immediateRender:false). A plain .to() would record its start when the
      // trigger is created — before the intro, while the cards are still hidden — and hide them on the first pixel of scroll.
      // The exit moves .float-fly wrappers; the intro and the mouse parallax own the .float-card inside, so nothing fights.
      const ir = { immediateRender: false };
      gsap.timeline({ defaults: { ease: "none", force3D: true }, scrollTrigger: {
          trigger: root.current, start: "top top", end: mobile ? "+=65%" : "+=100%", scrub: 1,
          pin: true, pinType: "fixed", pinSpacing: false,
          // No anticipatePin: Lenis drives the scroll on the GSAP ticker, so there is no scroll-thread lag to anticipate;
          // with it the pin re-engaged ~40px early on the way back up (a jump at the pin's end).
          onLeave: () => setLive(false), onEnterBack: () => setLive(true) } })
        .fromTo(q(".hero-mark-scroll"), { rotate: 0, scale: 1 }, { rotate: 120, scale: mobile ? 5 : 6, ease: "power1.in", ...ir }, 0)
        .fromTo(q(".hero-art .mark-lines"), { autoAlpha: 0.85 }, { autoAlpha: 1, ...ir }, 0)   // line work brightens as it zooms
        .fromTo(q(".hero-glow-wrap"), { autoAlpha: 1 }, { autoAlpha: 0, ...ir }, 0)
        .fromTo(q(".iqra"), { scale: 1, autoAlpha: 1 }, { scale: 1.3, autoAlpha: 0, ...ir }, 0)
        .fromTo(q(".hero-copy"), { yPercent: 0, autoAlpha: 1 }, { yPercent: -30, autoAlpha: 0, ...ir }, 0)
        .fromTo(q(".hero-blobs"), { autoAlpha: 1 }, { autoAlpha: 0.5, ...ir }, 0)
        .fromTo(q(".float-fly"), { xPercent: 0, yPercent: 0, rotate: 0, autoAlpha: 1 }, {
          xPercent: (i) => [-260, 240, -180, 220][i % 4], yPercent: (i) => [-200, -140, 220, 160][i % 4],
          rotate: (i) => [-30, 25, 20, -25][i % 4], autoAlpha: 0, ease: "power1.in", ...ir }, 0);
    });

    return () => { mm.revert(); idle.forEach((t) => t.kill()); root.current?.classList.remove("hero-live"); window.removeEventListener("qtv:splash-done", play); };
  }, { scope: root });

  return (
    <section ref={root} className="relative h-[100svh] min-h-[720px] overflow-hidden bg-night text-white [perspective:1200px]">
      <video className="absolute inset-0 h-full w-full object-cover opacity-25 motion-reduce:hidden" src="/video/hero.mp4" autoPlay muted loop playsInline aria-hidden onError={(e) => (e.currentTarget.style.display = "none")} />

      {/* Liquid blobs */}
      <div className="hero-blobs pointer-events-none absolute inset-0">
        <div className="blob absolute -left-[10%] top-[10%] h-[55vh] w-[55vh] [--blob:rgb(29_154_116/.70)]" />
        <div className="blob absolute right-[5%] top-[-10%] h-[60vh] w-[60vh] [--blob:rgb(124_58_237/.60)] [animation-delay:-6s]" />
        <div className="blob absolute bottom-[-15%] right-[25%] h-[50vh] w-[50vh] [--blob:rgb(244_114_182/.40)] [animation-delay:-12s]" />
      </div>
      <div className="pattern-girih absolute inset-0 opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(12,46,37,.85)_100%)]" />

      {/* The mark, line-drawn, with اقْرَأْ centred on top of it.
          Phones: top-right behind the header band, clear of the headline. Desktop: right side, vertically centred, ~44vw. */}
      <div className="hero-art pointer-events-none absolute right-[-14vw] top-[56px] aspect-[81/64] w-[90vw] max-w-[calc((100svh-430px)*1.27)] md:right-[2vw] md:top-1/2 md:w-[44vw] md:max-w-none md:-translate-y-1/2" aria-hidden>
        <div className="hero-glow-wrap absolute inset-[-12%]">
          <div data-reveal className="hero-glow absolute inset-0 rounded-full bg-[radial-gradient(closest-side,rgba(124,58,237,.38),rgba(29,154,116,.22)_55%,transparent)]" />
        </div>
        <div className="hero-mark-scroll absolute inset-0">
          <div className="hero-mark-mouse absolute inset-0">
            <div data-reveal className="hero-mark-idle absolute inset-0">
              <LogoMark variant="line" className="block h-full w-full" />
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute right-[-14vw] top-[56px] aspect-[81/64] w-[90vw] max-w-[calc((100svh-430px)*1.27)] md:right-[2vw] md:top-1/2 md:w-[44vw] md:max-w-none md:-translate-y-1/2">
        <div className="iqra absolute left-1/2 top-1/2 w-[52%] -translate-x-1/2 -translate-y-1/2 md:w-[72%]">
          <div className="iqra-mouse">
            <svg viewBox="0 0 600 360" className="w-full drop-shadow-[0_0_40px_rgba(201,165,74,.35)]" role="img" aria-label="Iqra — Read">
              <defs>
                <linearGradient id="iqraGrad" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0" stopColor="#f3e3b0" /><stop offset=".5" stopColor="#c9a54a" /><stop offset="1" stopColor="#f472b6" />
                </linearGradient>
              </defs>
              <text className="iqra-text" x="300" y="250" textAnchor="middle" fontFamily="Amiri, serif" fontWeight="700" fontSize="260" fill="url(#iqraGrad)" fillOpacity="0" stroke="#c9a54a" strokeWidth="1.5" strokeDasharray="1400" strokeDashoffset="1400" direction="rtl">اقْرَأْ</text>
            </svg>
            <p data-reveal className="hero-fade -mt-4 hidden text-center text-sm text-gold-soft/80 md:block">Iqra: “Read.” The first word revealed.</p>
          </div>
        </div>
      </div>

      {/* Floating cards (desktop). Solid, not glass: they move over moving line work, where backdrop-filter flickers. */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="float-fly absolute right-[38%] top-[20%]">
          <div data-depth="1.4" data-reveal className="float-card card-solid-dark rounded-2xl px-5 py-4">
            <p className="flex items-center gap-2 text-sm font-semibold"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald" />Live class now</p>
            <p className="mt-1 text-xs text-white/65">Surah Al-Mulk with Ustadha Amina</p>
          </div>
        </div>
        <div className="float-fly absolute right-[3%] top-[22%]">
          <div data-depth="0.8" data-reveal className="float-card card-solid-dark w-48 rounded-2xl p-4">
            <p className="text-xs text-white/60">Tajweed accuracy</p>
            <p className="mt-1 font-display text-4xl">92%</p>
            <div className="mt-2 h-1.5 rounded bg-white/10"><div className="h-full w-[92%] rounded bg-[linear-gradient(90deg,#1d9a74,#7c3aed,#f472b6)]" /></div>
          </div>
        </div>
        <div className="float-fly absolute bottom-[14%] right-[34%]">
          <div data-depth="1.1" data-reveal className="float-card card-solid-dark rounded-2xl px-5 py-4">
            <p className="text-xs text-white/60">Hifz streak</p>
            <p className="font-display text-2xl">27 days 🔥</p>
          </div>
        </div>
        <div className="float-fly absolute bottom-[18%] right-[4%]">
          <div data-depth="1.6" data-reveal className="float-card card-solid-dark rounded-2xl px-5 py-4">
            <p className="text-sm font-semibold">Female tutors available</p>
            <p className="text-xs text-white/65">For sisters and children</p>
          </div>
        </div>
      </div>

      <div className="hero-copy container-x relative flex h-full flex-col justify-end pb-14 pt-40 md:justify-center md:pb-0">
        <h1 className="max-w-[12ch] text-[clamp(3.25rem,8.2vw,8rem)] leading-[0.92]">
          <span className="block overflow-hidden pb-[0.06em]"><span data-line data-reveal className="block">Learn the</span></span>
          <span className="block overflow-hidden pb-[0.06em]"><span data-line data-reveal className="text-gradient-gold block">Quran live,</span></span>
          <span className="block overflow-hidden pb-[0.06em]"><span data-line data-reveal className="block">from home.</span></span>
        </h1>
        <p data-reveal className="hero-fade mt-7 max-w-[44ch] text-lg text-white/80 md:text-xl">
          One-to-one classes with certified tutors for children, adults and sisters. Qaida, Tajweed, Hifz and Arabic, in your time zone.
        </p>
        <div data-reveal className="hero-fade mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link href="/free-trial" className="btn btn-primary shine w-full text-lg sm:w-auto">Get 3 free classes</Link>
          <Link href="#classroom" className="btn glass-flat w-full text-lg text-white hover:bg-white/15 sm:w-auto">See the classroom</Link>
        </div>
      </div>

    </section>
  );
}
