"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/** Slim conversion bar: appears after the hero, hides near forms, can be dismissed. */
export default function StickyCTA() {
  const [show, setShow] = useState(false);
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    try { if (sessionStorage.getItem("qtv-sticky-closed")) setClosed(true); } catch {}
    const onScroll = () => {
      const past = window.scrollY > window.innerHeight * 1.6;
      const nearForm = [...document.querySelectorAll("[data-lead-form]")].some((el) => {
        const r = el.getBoundingClientRect(); return r.top < window.innerHeight && r.bottom > 0;
      });
      setShow(past && !nearForm);
    };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && !closed && (
        <motion.div initial={{ y: 120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 120, opacity: 0 }} transition={{ type: "spring", damping: 24, stiffness: 240 }}
          className="fixed bottom-5 left-1/2 z-40 w-[min(640px,calc(100vw-120px))] -translate-x-1/2 max-sm:left-3 max-sm:w-[calc(100vw-100px)] max-sm:translate-x-0">
          <div className="nav-glass relative flex items-center gap-3 rounded-2xl py-2.5 pl-5 pr-2.5 text-white">
            <span className="hidden h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-emerald sm:block" />
            <p className="flex-1 text-[0.95rem] leading-tight"><span className="font-semibold">3 free trial classes</span><span className="hidden text-white/65 sm:inline">, with a free level check first</span></p>
            <Link href="/free-trial" className="btn btn-primary shrink-0 px-4 py-2.5 text-[0.95rem]">Claim</Link>
            <button onClick={() => { setClosed(true); try { sessionStorage.setItem("qtv-sticky-closed", "1"); } catch {} }} aria-label="Dismiss offer" className="rounded-lg p-2 text-white/50 hover:text-white">✕</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
