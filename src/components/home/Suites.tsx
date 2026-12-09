"use client";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Laptop, Phone, Tablet, StudentScreen, ParentPhoneScreen, ParentTabletScreen, TeacherScreen } from "@/components/mockups/Devices";
import AnimatedMark from "@/components/ui/AnimatedMark";

const suites = [
  {
    tag: "For Students", tone: "bg-emerald/10 text-deep", title: "Student Suite", lead: "Learn, recite and remember.", leadTone: "text-emerald",
    text: "Live one-to-one classes, a digital Mushaf you share with your tutor, recordings to revise and a hifz plan that keeps you on track.",
    points: ["Live classroom with shared Mushaf", "Tajweed practice with tutor feedback", "Hifz tracker: sabaq, sabqi, manzil"],
    href: "/courses", cta: "Explore Student Suite", device: "laptop",
  },
  {
    tag: "For Parents", tone: "bg-violet/10 text-violet", title: "Parent Suite", lead: "See every lesson, every day.", leadTone: "text-violet",
    text: "Daily progress reports, attendance, homework and direct messages with your child’s tutor, from your phone.",
    points: ["Daily reports after every class", "Schedule, reschedule and pay", "Female tutor on request"],
    href: "/free-trial", cta: "Explore Parent Suite", device: "phone",
  },
];

export default function Suites() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion()) { gsap.set(root.current!.querySelectorAll("[data-reveal]"), { autoAlpha: 1 }); return; }
    const q = gsap.utils.selector(root);
    q(".suite-card").forEach((card: HTMLElement, i: number) => {
      gsap.fromTo(card, { y: 140, rotate: i ? 6 : -6, autoAlpha: 0 }, { y: 0, rotate: 0, autoAlpha: 1, ease: "none", scrollTrigger: { trigger: card, start: "top 100%", end: "top 55%", scrub: 1 } });
      gsap.fromTo(card.querySelector(".device"), { y: 60, scale: 0.9 }, { y: -30, scale: 1.04, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 1 } });
    });
    gsap.fromTo(q(".teacher"), { clipPath: "inset(0% 50% 0% 50% round 24px)" }, { clipPath: "inset(0% 0% 0% 0% round 24px)", ease: "none", scrollTrigger: { trigger: q(".teacher")[0], start: "top 95%", end: "top 45%", scrub: 1 } });

    // 3D hover tilt
    q(".tilt").forEach((el: HTMLElement) => {
      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(el, { rotateY: x * 10, rotateX: -y * 8, duration: 0.6, ease: "power3.out", transformPerspective: 1000 });
      };
      const leave = () => gsap.to(el, { rotateY: 0, rotateX: 0, duration: 0.8, ease: "elastic.out(1,.5)" });
      el.addEventListener("mousemove", move); el.addEventListener("mouseleave", leave);
    });
  }, { scope: root });

  return (
    <section data-nav-theme="light" ref={root} className="relative overflow-hidden bg-white py-24 md:py-36">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <span className="chip bg-emerald/10 text-deep">One Platform, Three Apps</span>
          <h2 className="h-section mt-5 text-night">Built for Students, Parents <span className="text-gradient">and Tutors.</span></h2>
        </div>

        <div className="relative mt-16 grid gap-8 md:grid-cols-2">
          <span className="suite-hub absolute left-1/2 top-[38%] z-10 hidden h-16 w-16 -translate-x-1/2 place-items-center rounded-full bg-white shadow-xl md:grid">
            <AnimatedMark className="h-9 w-11" parallax={false} />
          </span>
          {suites.map((s) => (
            <article key={s.title} data-reveal className="suite-card tilt group overflow-hidden rounded-[24px] border border-night/10 bg-white shadow-[0_40px_80px_-50px_rgba(12,46,37,.5)]">
              <div className={`relative h-[230px] overflow-hidden sm:h-[340px] md:h-[400px] ${s.device === "laptop" ? "bg-[radial-gradient(ellipse_at_50%_80%,#d9f2e8,transparent_70%)]" : "bg-[radial-gradient(ellipse_at_50%_80%,#ede4ff,transparent_70%)]"}`}>
                <div className="device absolute inset-x-6 bottom-6">
                  {s.device === "laptop" ? (
                    <Laptop><StudentScreen /></Laptop>
                  ) : (
                    <div className="relative flex items-end justify-center">
                      <Tablet className="w-[78%] -rotate-[6deg] translate-x-[10%]"><ParentTabletScreen /></Tablet>
                      <Phone className="absolute bottom-[-6%] left-[2%] w-[30%] rotate-[-4deg]"><ParentPhoneScreen /></Phone>
                    </div>
                  )}
                </div>
              </div>
              <div className="p-8 md:p-10">
                <span className={`chip ${s.tone}`}>{s.tag}</span>
                <h3 className="mt-5 text-[clamp(2.25rem,1.6rem+2.6vw,3rem)] text-night">{s.title}</h3>
                <p className={`mt-3 text-xl font-semibold ${s.leadTone}`}>{s.lead}</p>
                <p className="mt-4 text-mist">{s.text}</p>
                <ul className="mt-6 space-y-3">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-night">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1d9a74" strokeWidth="2.5"><path d="M5 12l5 5L20 7" /></svg>{p}
                    </li>
                  ))}
                </ul>
                <Link href={s.href} className="mt-8 inline-flex min-h-11 items-center gap-2 text-lg font-semibold text-emerald transition-[gap] duration-300 hover:gap-3">{s.cta} <span aria-hidden>→</span></Link>
              </div>
            </article>
          ))}
        </div>

        <article data-nav-theme="dark" className="teacher mt-8 grid items-center gap-10 overflow-hidden rounded-[24px] bg-night p-8 text-white md:grid-cols-[1fr_1.1fr] md:p-12">
          <div>
            <span className="chip bg-rose/20 text-rose">For Tutors</span>
            <h3 className="mt-5 text-[clamp(2.25rem,1.6rem+2.6vw,3rem)]">Teacher Suite</h3>
            <p className="mt-3 text-xl font-semibold text-gold-soft">Teach the way you would in the masjid.</p>
            <p className="mt-4 max-w-[48ch] text-white/70">Highlight words on a shared Mushaf, mark Tajweed mistakes as they happen and send each student’s report in one tap.</p>
            <Link href="/contact?topic=careers" className="btn btn-primary mt-8">Become a QTV Tutor</Link>
          </div>
          <Tablet className="tilt rotate-[2deg]"><TeacherScreen /></Tablet>
        </article>
      </div>
    </section>
  );
}
