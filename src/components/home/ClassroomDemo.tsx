"use client";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

const nav = [
  { label: "Dashboard", icon: "M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z" },
  { label: "My classes", icon: "M4 6h16v10H4zM8 20h8M12 16v4", active: true },
  { label: "Quran reader", icon: "M12 6c-2-1.5-5-2-8-1.5V19c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V4.5C17 4 14 4.5 12 6zM12 6v14.5" },
  { label: "Tajweed lab", icon: "M9 18V6l10-2v12M9 18a3 3 0 11-6 0 3 3 0 016 0zm10-2a3 3 0 11-6 0 3 3 0 016 0z" },
  { label: "Hifz tracker", icon: "M12 21s-7-4.5-7-11a4 4 0 017-2.6A4 4 0 0119 10c0 6.5-7 11-7 11z" },
  { label: "Reports", icon: "M5 20V10M12 20V4M19 20v-7" },
];

const rows = [
  { course: "Tajweed: rules of Madd", sub: "Ustadha Amina, 30 min", status: "Live", tone: "bg-emerald/20 text-emerald-300", next: "Now", progress: 64, ar: "مد", grad: "from-emerald to-teal-400" },
  { course: "Hifz: Juz Amma", sub: "Ustadh Bilal, 30 min", status: "Upcoming", tone: "bg-violet/25 text-violet-soft", next: "Today 6:30 pm", progress: 87, ar: "حفظ", grad: "from-violet to-rose" },
  { course: "Qaida: joined letters", sub: "Ustadha Huda, 30 min", status: "Homework", tone: "bg-amber-400/20 text-amber-300", next: "Tue 5:00 pm", progress: 42, ar: "قاعدة", grad: "from-amber-400 to-rose" },
  { course: "Arabic: Quranic vocabulary", sub: "Ustadh Omar, 45 min", status: "Completed", tone: "bg-sky-400/20 text-sky-300", next: "Thu 7:00 pm", progress: 100, ar: "لغة", grad: "from-sky-400 to-violet" },
];

const kpis = [
  { label: "Classes this month", value: 18, suffix: "", delta: "+4" },
  { label: "Tajweed accuracy", value: 92, suffix: "%", delta: "+6%" },
  { label: "Ayahs memorised", value: 412, suffix: "", delta: "+38" },
  { label: "Attendance", value: 98, suffix: "%", delta: "+2%" },
];

export default function ClassroomDemo() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    if (prefersReducedMotion()) { gsap.set(q("[data-reveal]"), { autoAlpha: 1 }); return; }

    const stage = q(".app-stage")[0] as HTMLElement;

    // 3D tilt-in of the app frame. Perspective comes from its parent (the ring); the frame itself is flat,
    // backface-hidden and promoted (will-change, force3D) so Chrome never re-rasterises it mid-scrub.
    gsap.fromTo(q(".app-frame"),
      { rotateX: 18, scale: 0.82, y: 120, autoAlpha: 0.4 },
      { rotateX: 0, scale: 1, y: 0, autoAlpha: 1, ease: "none", force3D: true, // start state applied at once: the frame is partly on screen before its trigger
        scrollTrigger: { trigger: stage, start: "top 95%", end: "top 15%", scrub: 1 } });

    // Floating cards: ONE scrubbed timeline per card. Enter (x / rotate / autoAlpha) then drift (y), so no two
    // tweens ever own the same element. immediateRender:false — before the trigger they stay hidden by [data-reveal].
    const vh = window.innerHeight;
    const card = (sel: string, from: gsap.TweenVars, startPct: number, endPct: number, drift: number) => {
      const el = q(sel)[0]; if (!el) return;
      const enter = ((startPct - endPct) / 100) * vh;                       // px of scroll the entrance takes
      const rest = drift ? stage.offsetHeight + (endPct / 100) * vh : 0;    // px from "top end%" to "bottom top"
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: {
        trigger: stage, start: `top ${startPct}%`, end: drift ? "bottom top" : `top ${endPct}%`, scrub: 1 } });
      tl.fromTo(el, { ...from, autoAlpha: 0 }, { x: 0, y: 0, rotate: 0, autoAlpha: 1, duration: enter, immediateRender: false });
      if (drift) tl.fromTo(el, { y: 0 }, { y: drift, duration: rest, immediateRender: false });
    };
    card(".fly-left", { x: -260, y: 0, rotate: -14 }, 70, 20, -60);
    card(".fly-right", { x: 260, y: 0, rotate: 14 }, 65, 15, -60);
    card(".fly-top", { x: 0, y: -120, rotate: 0 }, 60, 20, 0);

    const once = { trigger: stage, start: "top 40%", once: true }; // entrance-only: plays once, never reverses
    q("[data-kpi]").forEach((el: HTMLElement) => {
      const o = { v: 0 };
      el.textContent = "0"; // counts up from 0 when it scrolls in (the server HTML keeps the real value for no-JS)
      gsap.to(o, { v: Number(el.dataset.kpi), duration: 2, ease: "power3.out", scrollTrigger: once, onUpdate: () => (el.textContent = Math.round(o.v).toString()) });
    });
    gsap.fromTo(q(".bar-fill"), { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "expo.out", stagger: 0.12, scrollTrigger: once });
    gsap.fromTo(q(".row"), { x: 40, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.9, stagger: 0.1, ease: "expo.out", scrollTrigger: once });
    gsap.fromTo(q(".ring-arc"), { strokeDashoffset: 302 }, { strokeDashoffset: 302 * (1 - 0.87), duration: 2.2, ease: "power3.out", scrollTrigger: once });
    gsap.fromTo(q(".chart-line"), { strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: 2.4, ease: "power2.inOut", scrollTrigger: once });
  }, { scope: root });

  return (
    <section data-nav-theme="light" ref={root} id="classroom" className="relative z-10 overflow-hidden rounded-t-[32px] bg-sage py-24 shadow-[0_-30px_60px_-24px_rgba(0,0,0,.5)] md:py-36">
      <div className="pointer-events-none absolute inset-0">
        <div className="blob absolute left-[5%] top-[30%] h-[40vw] w-[40vw] [--blob:rgb(29_154_116/.25)]" />
        <div className="blob absolute right-[0%] top-[10%] h-[38vw] w-[38vw] [--blob:rgb(124_58_237/.20)] [animation-delay:-8s]" />
      </div>

      <div className="container-x relative text-center">
        <span className="chip bg-violet/10 text-violet">The QTV Classroom</span>
        <h2 className="h-section mx-auto mt-5 max-w-[16ch] text-night">Everything a Student Needs, <span className="text-gradient">on One Screen.</span></h2>
        <p className="lede mx-auto mt-6">Join live classes, read from the Mushaf with your tutor, practise Tajweed and track every ayah you memorise. On web, iPhone and Android.</p>
      </div>

      <div className="app-stage container-x relative mt-20 [perspective:1600px]">
        {/* The ring is a plain translucent panel (no backdrop-filter: it sits over the moving blobs and holds a 3D-tilted child).
            It is also the tilt's perspective parent. */}
        <div className="relative mx-auto max-w-[1180px] rounded-[26px] border border-white/60 bg-white/55 p-2.5 shadow-[0_60px_120px_-40px_rgba(12,46,37,.55)] [perspective:1600px]">
          {/* .app-frame gets the 3D tilt only; the clipping + rounded corners live on the inner wrapper, never on the transformed box. */}
          <div className="app-frame origin-top">
          <div data-nav-theme="dark" className="grid min-h-[620px] grid-cols-1 overflow-hidden rounded-[20px] bg-[#0a1915] text-white md:grid-cols-[230px_1fr]">
            {/* Sidebar */}
            <aside className="hidden flex-col border-r border-white/[0.07] p-5 md:flex">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[linear-gradient(135deg,#1d9a74,#7c3aed)] font-display text-lg">A</span>
                <span><span className="block font-semibold leading-tight">Aisha’s classroom</span><span className="text-sm text-white/55">Student portal</span></span>
              </div>
              <button className="btn btn-violet mt-6 w-full py-3 text-[0.95rem]" tabIndex={-1} aria-hidden>+ Book Extra Class</button>
              <nav className="mt-6 space-y-1" aria-hidden>
                {nav.map((n) => (
                  <span key={n.label} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[0.95rem] ${n.active ? "bg-white text-night font-semibold" : "text-white/65"}`}>
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7"><path d={n.icon} /></svg>{n.label}
                  </span>
                ))}
              </nav>
              <div className="mt-auto rounded-xl border border-white/10 p-4 text-sm">
                <p className="font-semibold">QTV Tutor app</p>
                <p className="text-white/55">Same classroom on iPhone and Android</p>
              </div>
            </aside>

            {/* Main */}
            <div className="p-5 md:p-8" aria-hidden>
              <div className="flex items-center gap-3">
                <div className="flex h-11 flex-1 items-center gap-3 rounded-lg bg-white/[0.05] px-4 text-sm text-white/45 md:max-w-md">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>Search surahs, lessons, notes…
                </div>
              </div>
              <div className="mt-7 flex flex-wrap items-end justify-between gap-4">
                <div><p className="font-display text-3xl md:text-4xl">My classes</p><p className="text-white/55">Your courses, tutors and progress</p></div>
                <div className="flex gap-2">
                  <span className="rounded-lg border border-white/10 px-4 py-2.5 text-sm">Schedule</span>
                  <span className="pulse-ring rounded-lg bg-[linear-gradient(135deg,#1d9a74,#14b8a6)] px-4 py-2.5 text-sm font-semibold">● Join live class</span>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {kpis.map((k) => (
                  <div key={k.label} className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 md:p-5">
                    <p className="text-sm text-white/55">{k.label}</p>
                    <p className="mt-2 flex flex-wrap items-baseline gap-x-2"><span className="font-display text-[1.75rem] sm:text-3xl md:text-4xl"><span data-kpi={k.value}>{k.value}</span>{k.suffix}</span><span className="text-sm font-semibold text-emerald-300">{k.delta}</span></p>
                  </div>
                ))}
              </div>

              <div className="mt-6 overflow-hidden rounded-xl border border-white/[0.08]">
                <div className="hidden grid-cols-[2fr_1fr_1fr_1.3fr] px-5 py-3 text-sm text-white/45 md:grid"><span>Course</span><span>Status</span><span>Next class</span><span>Progress</span></div>
                {rows.map((r) => (
                  <div key={r.course} data-reveal className="row grid grid-cols-1 gap-2 border-t border-white/[0.06] px-4 py-4 md:grid-cols-[2fr_1fr_1fr_1.3fr] md:items-center md:gap-4 md:px-5">
                    <div className="flex items-center gap-3 md:gap-4">
                      <span className={`arabic grid h-11 w-12 shrink-0 md:h-12 md:w-16 place-items-center rounded-lg bg-gradient-to-br ${r.grad} text-xl text-white`}>{r.ar}</span>
                      <span><span className="block font-semibold">{r.course}</span><span className="text-sm text-white/50">{r.sub}</span></span>
                    </div>
                    <span className="pl-[60px] md:pl-0"><span className={`chip ${r.tone}`}>{r.status}</span></span>
                    <span className="hidden text-white/75 md:block">{r.next}</span>
                    <span className="hidden items-center gap-3 md:flex">
                      <span className="h-2 flex-1 overflow-hidden rounded bg-white/10"><span className="bar-fill block h-full origin-left rounded bg-[linear-gradient(90deg,#1d9a74,#7c3aed,#f472b6)]" style={{ width: `${r.progress}%` }} /></span>
                      <span className="w-10 text-right text-sm text-white/65">{r.progress}%</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
            </div>
          </div>
        </div>

        {/* Floating glass cards */}
        <div data-reveal className="fly-top card-solid-dark absolute right-[2%] top-[-28px] hidden items-center gap-3 rounded-xl px-5 py-3.5 text-white shadow-2xl lg:flex">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald" />
          <span><span className="block font-semibold">Class starts in 5 minutes</span><span className="text-sm text-white/60">Hifz with Ustadh Bilal</span></span>
        </div>

        <div data-reveal className="fly-left card-solid-light absolute -left-2 top-[46%] hidden w-[300px] rounded-2xl p-5 lg:block xl:-left-10">
          <p className="flex items-center gap-2 font-semibold text-night">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><path d="M5 20V10M12 20V4M19 20v-7" /></svg>Ayahs memorised per week
          </p>
          <svg viewBox="0 0 260 90" className="mt-4 w-full">
            <defs><linearGradient id="lg1" x1="0" x2="1"><stop offset="0" stopColor="#1d9a74" /><stop offset="1" stopColor="#7c3aed" /></linearGradient></defs>
            <path className="chart-line" d="M2 70 C 40 30, 70 30, 100 55 S 150 80, 175 45 S 230 10, 258 14" fill="none" stroke="url(#lg1)" strokeWidth="4" strokeLinecap="round" strokeDasharray="600" />
            <circle cx="175" cy="45" r="6" fill="#7c3aed" stroke="white" strokeWidth="3" />
          </svg>
          <p className="mt-3 rounded-lg bg-emerald/10 px-3 py-2 text-[0.95rem] font-semibold text-deep">Best week yet: +38 ayahs</p>
        </div>

        <div data-reveal className="fly-right card-solid-light absolute -right-2 top-[30%] hidden w-[250px] rounded-2xl p-5 text-center lg:block xl:-right-10">
          <p className="font-semibold text-night">Juz Amma</p>
          <svg viewBox="0 0 120 120" className="mx-auto mt-3 h-36 w-36 -rotate-90">
            <defs><linearGradient id="rg1" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#1d9a74" /><stop offset=".6" stopColor="#7c3aed" /><stop offset="1" stopColor="#f472b6" /></linearGradient></defs>
            <circle cx="60" cy="60" r="48" fill="none" stroke="#e7ece8" strokeWidth="12" />
            <circle className="ring-arc" cx="60" cy="60" r="48" fill="none" stroke="url(#rg1)" strokeWidth="12" strokeLinecap="round" strokeDasharray="302" strokeDashoffset="39" />
          </svg>
          <p className="-mt-[94px] mb-[52px] font-display text-3xl text-night">87%</p>
          <p className="text-sm text-mist">memorised</p>
        </div>

        <div className="relative z-10 mx-auto -mt-7 flex w-max items-center gap-4 rounded-xl border border-white/70 bg-white/[0.92] px-5 py-1 shadow-xl">
          <span className="flex items-center gap-2 font-semibold text-night"><span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald" />Live Demo</span>
          <span className="h-5 w-px bg-night/15" />
          <Link href="/free-trial" className="inline-flex min-h-11 items-center font-semibold text-violet hover:underline">Try It Free</Link>
        </div>
      </div>
    </section>
  );
}
