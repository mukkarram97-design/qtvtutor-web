"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { audiences, courses, type Audience } from "@/lib/site";

export default function CourseExplorer({ initial = "all", limit }: { initial?: Audience | "all"; limit?: number }) {
  const [filter, setFilter] = useState<Audience | "all">(initial);
  const list = courses.filter((c) => filter === "all" || c.audience.includes(filter)).slice(0, limit);
  const tabs: { id: Audience | "all"; label: string }[] = [{ id: "all", label: "All courses" }, ...audiences.map((a) => ({ id: a.id, label: a.title }))];

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter courses">
        {tabs.map((t) => (
          <button key={t.id} role="tab" aria-selected={filter === t.id} onClick={() => setFilter(t.id)}
            className={`relative min-h-11 rounded-[10px] px-5 py-2.5 text-sm transition ${filter === t.id ? "text-white" : "text-night hover:bg-night/5"}`}>
            {filter === t.id && <motion.span layoutId="course-pill" className="absolute inset-0 rounded-[10px] bg-night" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>

      <motion.ul layout className="mt-10 divide-y divide-night/10 border-y border-night/10">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((c) => (
            <motion.li key={c.slug} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <Link href={`/courses/${c.slug}`} className="group grid grid-cols-[1fr_auto] items-center gap-6 py-6 md:grid-cols-[90px_1fr_1.2fr_auto] md:gap-10">
                <span className="arabic hidden text-4xl text-gold transition-transform duration-500 group-hover:-translate-x-2 md:block">{c.arabic}</span>
                <span>
                  <span className="block font-display text-2xl text-night transition-colors group-hover:text-emerald md:text-3xl">{c.title}</span>
                  <span className="mt-1 block text-sm text-mist">{c.level}{c.ages ? `, ages ${c.ages}` : ""}</span>
                </span>
                <span className="hidden text-mist md:block">{c.summary}</span>
                <span className="grid h-12 w-12 place-items-center rounded-full border border-night/15 text-night transition group-hover:border-emerald group-hover:bg-emerald group-hover:text-white" aria-hidden>
                  <svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" fill="none" strokeWidth="1.6" /></svg>
                </span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
