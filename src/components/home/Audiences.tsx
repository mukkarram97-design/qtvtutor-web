"use client";
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { RevealHeading } from "@/components/ui/Reveal";

const panels = [
  { id: "children", title: "For Children", arabic: "أطفال", cta: "Courses for Children", text: "Short, lively lessons from Qaida to Hifz, with a daily report for parents.", tone: "bg-emerald" },
  { id: "adults", title: "For Adults", arabic: "كبار", cta: "Courses for Adults", text: "Start from the alphabet or perfect your Tajweed — privately, at hours that suit your work.", tone: "bg-deep" },
  { id: "females", title: "For Sisters", arabic: "أخوات", cta: "Courses for Sisters", text: "Learn with a female teacher, for yourself or your daughters.", tone: "bg-night-2" },
];

// Hover (or tap) a panel and it opens; the others give way. Motion answers the user, nothing autoplays.
export default function Audiences() {
  const [active, setActive] = useState(0);
  return (
    <section data-nav-theme="light" className="bg-sage pb-24 pt-10 md:pb-32 md:pt-16">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
          <RevealHeading className="text-[clamp(2.4rem,4.4vw,4rem)] text-night">Whoever You Are, There Is a Teacher for You.</RevealHeading>
          <p className="lede md:justify-self-end">Every class is live and one-to-one. Your tutor teaches only you, at your level.</p>
        </div>

        <div className="mt-14 flex h-[560px] flex-col gap-3 md:h-[480px] md:flex-row">
          {panels.map((p, i) => (
            <motion.div
              key={p.id}
              layout
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              animate={{ flexGrow: active === i ? 3.2 : 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              data-nav-theme={p.tone === "bg-emerald" ? "light" : "dark"}
              className={`relative min-h-0 basis-0 cursor-pointer overflow-hidden rounded-[28px] ${p.tone} text-white`}
            >
              <div className="pattern-girih absolute inset-0 opacity-70" />
              <span className="arabic absolute -bottom-6 right-4 text-[9rem] leading-none text-gold/25 md:text-[12rem]">{p.arabic}</span>
              <div className="relative flex h-full flex-col justify-between p-7 md:p-9">
                <h3 className="text-[clamp(1.875rem,1.5rem+1.6vw,2.25rem)]">{p.title}</h3>
                <motion.div animate={{ opacity: active === i ? 1 : 0, y: active === i ? 0 : 16 }} transition={{ duration: 0.4, delay: active === i ? 0.25 : 0 }} className="max-w-sm">
                  <p className="text-white/80">{p.text}</p>
                  <Link href={`/courses?for=${p.id}`} tabIndex={active === i ? 0 : -1} className="btn btn-primary mt-5">{p.cta}</Link>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
