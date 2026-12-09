"use client";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import AnimatedMark from "@/components/ui/AnimatedMark";

const I = ({ d, c = "currentColor" }: { d: string; c?: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
);
const icons = {
  child: "M12 7a3 3 0 100-6 3 3 0 000 6zM6 22v-5a6 6 0 0112 0v5",
  user: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z",
  heart: "M12 21s-7-4.5-7-11a4 4 0 017-2.6A4 4 0 0119 10c0 6.5-7 11-7 11z",
  star: "M12 2l3 7 7 .6-5.3 4.7 1.6 7-6.3-3.8L5.7 21l1.6-7L2 9.6 9 9z",
  search: "M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-4-4",
  check: "M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11",
  cal: "M3 5h18v16H3zM16 3v4M8 3v4M3 10h18",
  play: "M5 3l14 9-14 9z",
  card: "M2 6h20v12H2zM2 10h20",
  chart: "M5 20V10M12 20V4M19 20v-7",
  book: "M12 6c-2-1.5-5-2-8-1.5V19c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V4.5C17 4 14 4.5 12 6z",
  mic: "M12 2a3 3 0 00-3 3v6a3 3 0 006 0V5a3 3 0 00-3-3zM5 11a7 7 0 0014 0M12 18v4",
  phone: "M7 2h10v20H7zM11 18h2",
  globe: "M12 22a10 10 0 100-20 10 10 0 000 20zM2 12h20M12 2a15 15 0 010 20",
  video: "M2 6h13v12H2zM15 10l7-4v12l-7-4",
  users: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8",
};

function Connector({ label }: { label?: string }) {
  return (
    <div className="relative flex h-10 items-center justify-center lg:h-auto lg:w-10 lg:shrink-0">
      <svg className="absolute h-full w-1 lg:h-1 lg:w-full" preserveAspectRatio="none" viewBox="0 0 100 4" aria-hidden>
        <line x1="0" y1="2" x2="100" y2="2" stroke="#7c3aed" strokeWidth="3" className="dash-flow hidden lg:block" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="absolute h-full w-0.5 border-l-2 border-dashed border-violet/60 lg:hidden" />
      <span className="relative h-3.5 w-3.5 rounded-full border-[3px] border-violet bg-white" />
      {label && <span className="absolute left-[calc(50%+16px)] top-1/2 z-10 -translate-y-1/2 whitespace-nowrap lg:left-auto lg:-top-9 lg:translate-y-0 rounded-md bg-emerald px-2 py-1 text-xs font-semibold leading-tight text-white">{label}</span>}
    </div>
  );
}

export default function Ecosystem() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion()) { gsap.set(root.current!.querySelectorAll("[data-reveal]"), { autoAlpha: 1 }); return; }
    const q = gsap.utils.selector(root);
    const tl = gsap.timeline({ scrollTrigger: { trigger: q(".eco")[0], start: "top 75%" } });
    tl.fromTo(q(".eco-col"), { y: 60, autoAlpha: 0, scale: 0.92 }, { y: 0, autoAlpha: 1, scale: 1, duration: 0.9, stagger: 0.12, ease: "back.out(1.6)" })
      .fromTo(q(".eco-item"), { x: -16, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.4, stagger: 0.025 }, "-=0.6")
      .fromTo(q(".eco-loop"), { autoAlpha: 0, scaleX: 0.2 }, { autoAlpha: 1, scaleX: 1, duration: 1, ease: "expo.out" }, "-=0.8");
    gsap.to(q(".orb"), { rotate: 360, duration: 24, repeat: -1, ease: "none" });
  }, { scope: root });

  return (
    <section data-nav-theme="light" ref={root} className="relative overflow-hidden bg-[#f7f8fb] py-24 md:py-36">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="h-section text-night">How QTV Tutor <span className="text-gradient">Brings It Together</span></h2>
          <p className="lede mx-auto mt-6">From the first free assessment to your certificate, every step happens in one place.</p>
        </div>

        <div className="eco relative mt-20">
          {/* Feedback loops */}
          <div data-reveal className="eco-loop pointer-events-none absolute inset-x-[20%] -top-10 bottom-[-40px] hidden rounded-[28px] border-2 border-dashed border-emerald/40 lg:block" />
          <span data-reveal className="eco-loop absolute left-1/2 -top-[58px] z-10 hidden -translate-x-1/2 rounded-xl border border-night/10 bg-white px-5 py-2.5 text-center shadow-lg lg:block">
            <span className="block font-semibold text-night">Progress and attendance</span><span className="text-sm text-mist">Reports, tests, certificates</span>
          </span>
          <span data-reveal className="eco-loop absolute -bottom-[64px] left-1/2 z-10 hidden -translate-x-1/2 rounded-xl border border-night/10 bg-white px-5 py-2.5 text-center shadow-lg lg:block">
            <span className="block font-semibold text-night">Lesson plans and homework</span><span className="text-sm text-mist">Sabaq, revision, Tajweed drills</span>
          </span>

          <div className="relative flex flex-col items-stretch lg:flex-row lg:items-center">
            <Col title="Learners" faded items={[["child", "Children"], ["user", "Adults"], ["heart", "Sisters"], ["star", "New Muslims"]]} />
            <Connector label="Free trial" />
            <div data-reveal className="eco-col card-solid-light flex-1 rounded-2xl p-5">
              <p className="flex items-center gap-2 font-display text-2xl text-night"><AnimatedMark className="h-7 w-9" parallax={false} />QTV Tutor</p>
              <p className="text-sm text-mist">Your online academy</p>
              <div className="mt-4 rounded-xl bg-[linear-gradient(135deg,#1d9a74,#14b8a6)] p-3 text-white"><p className="font-semibold">Student portal</p><p className="text-sm text-white/80">Web and app</p></div>
              <ul className="mt-3 space-y-2.5">{[["search", "Find a course"], ["check", "Free assessment"], ["cal", "Pick a schedule"], ["play", "Join live class"], ["card", "Pay monthly"], ["chart", "Track progress"]].map(([i, t]) => <li key={t} data-reveal className="eco-item flex items-center gap-2.5 text-base leading-snug lg:text-[0.95rem] text-mist"><I d={icons[i as keyof typeof icons]} c="#1d9a74" />{t}</li>)}</ul>
            </div>
            <Connector />
            <div data-reveal className="eco-col relative mx-auto grid h-[280px] w-[200px] shrink-0 place-items-center lg:mx-0">
              <div className="orb absolute inset-0 rounded-[50%] bg-[conic-gradient(from_0deg,#1d9a7433,#7c3aed44,#f472b644,#1d9a7433)] blur-xl" />
              <div className="relative grid h-full w-full place-items-center rounded-[110px] border border-white bg-white/[0.88] p-6 text-center">
                <div>
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-xl bg-[linear-gradient(135deg,#7c3aed,#f472b6)] text-white"><I d={icons.book} /></span>
                  <p className="mt-3 font-display text-xl leading-tight text-night">Learning Engine</p>
                  <p className="mt-2 text-base leading-relaxed text-mist lg:text-sm">Tutor matching<br />24/7 scheduling<br />Lesson plans<br />Assessments</p>
                </div>
              </div>
            </div>
            <Connector />
            <div data-reveal className="eco-col flex-1 overflow-hidden rounded-2xl border border-night/10 bg-white">
              <div className="bg-[linear-gradient(135deg,#7c3aed,#a78bfa)] p-4 text-white"><p className="font-semibold">Tutor control centre</p><p className="text-sm text-white/80">200+ certified tutors</p></div>
              <ul className="space-y-2.5 p-5">{[["book", "Shared digital Mushaf"], ["mic", "Tajweed corrections"], ["users", "Male and female tutors"], ["check", "Attendance"], ["chart", "Daily reports"], ["star", "Senior mentor reviews"]].map(([i, t]) => <li key={t} data-reveal className="eco-item flex items-center gap-2.5 text-base leading-snug lg:text-[0.95rem] text-mist"><I d={icons[i as keyof typeof icons]} c="#7c3aed" />{t}</li>)}</ul>
            </div>
            <Connector />
            <div data-reveal className="eco-col flex-1 rounded-2xl border border-night/10 bg-white p-5 shadow-[0_30px_60px_-40px_rgba(124,58,237,.6)] lg:w-[200px] lg:flex-none">
              <p className="font-display text-xl text-night">Join from Anywhere</p>
              <ul className="mt-4 space-y-2">{[["phone", "iPhone app"], ["phone", "Android app"], ["globe", "Web classroom"], ["video", "Zoom or Skype"]].map(([i, t]) => <li key={t} data-reveal className="eco-item flex items-center gap-2.5 rounded-lg bg-violet/[0.07] px-3 py-2 font-medium text-night"><I d={icons[i as keyof typeof icons]} c="#7c3aed" />{t}</li>)}</ul>
            </div>
          </div>
        </div>

        <div className="mt-28 grid gap-5 md:grid-cols-2">
          <Strip title="How You Learn" items={[["video", "Live 1-to-1"], ["play", "Recordings"], ["book", "Homework"], ["check", "Assessments"]]} />
          <Strip title="What You Learn" items={[["book", "Quran and Tajweed"], ["heart", "Hifz"], ["globe", "Arabic"], ["star", "Islamic studies"]]} violet />
        </div>
      </div>
    </section>
  );
}

function Col({ title, items }: { title: string; items: string[][]; faded?: boolean }) {
  return (
    <div data-reveal className="eco-col rounded-2xl border border-night/[0.07] bg-white/70 p-5 lg:w-[160px] lg:shrink-0">
      <p className="font-display text-xl text-night/70">{title}</p>
      <ul className="mt-3 space-y-2.5">{items.map(([i, t]) => <li key={t} data-reveal className="eco-item flex items-center gap-2.5 text-base leading-snug lg:text-[0.95rem] text-mist"><I d={icons[i as keyof typeof icons]} c="#1d9a74" />{t}</li>)}</ul>
    </div>
  );
}

function Strip({ title, items, violet }: { title: string; items: string[][]; violet?: boolean }) {
  return (
    <div className="rounded-2xl border border-night/10 bg-white p-6">
      <p className="font-semibold text-night">{title}</p>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
        {items.map(([i, t]) => (
          <span key={t} className="flex items-center gap-2.5 text-night">
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${violet ? "bg-violet/10" : "bg-emerald/10"}`}><I d={icons[i as keyof typeof icons]} c={violet ? "#7c3aed" : "#1d9a74"} /></span>{t}
          </span>
        ))}
      </div>
    </div>
  );
}
