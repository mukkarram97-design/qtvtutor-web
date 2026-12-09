"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { faqs } from "@/lib/site";

export default function FaqList() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="divide-y divide-night/15 border-y border-night/15">
      {faqs.map((f, i) => (
        <li key={f.q}>
          <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-6 py-6 text-left">
            <span className="font-display text-2xl text-night">{f.q}</span>
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border border-night/20 text-xl text-emerald transition-transform duration-300 ${open === i ? "rotate-45 bg-night text-gold" : ""}`}>+</span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                <p className="max-w-[60ch] pb-6 text-mist">{f.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </li>
      ))}
    </ul>
  );
}
