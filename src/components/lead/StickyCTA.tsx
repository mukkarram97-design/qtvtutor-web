"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/** Slim conversion bar: appears after the hero, hides near forms and over the footer, can be dismissed. */
export default function StickyCTA() {
  const [show, setShow] = useState(false);
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    try { if (sessionStorage.getItem("qtv-sticky-closed")) setClosed(true); } catch {}
    const onScroll = () => {
      const past = window.scrollY > window.innerHeight * 1.6;
      const nearForm = [...document.querySelectorAll("[data-lead-form], footer")].some((el) => {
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
          /* Phones: left of the WhatsApp / Ustadh column. Up to xl: left-aligned so it clears the "Ask Ustadh AI" label. */
          className="fixed bottom-4 left-3 z-40 w-[calc(100vw-92px)] sm:bottom-5 sm:left-5 sm:w-[min(640px,calc(100vw-290px))] xl:left-1/2 xl:w-[min(640px,calc(100vw-120px))] xl:-translate-x-1/2">
          <div className="nav-glass relative flex items-center gap-2 rounded-2xl py-1.5 pl-4 pr-1.5 text-white sm:gap-3 sm:py-2.5 sm:pl-5 sm:pr-2.5">
            <span className="hidden h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-emerald sm:block" />
            <p className="flex-1 text-base leading-tight"><span className="font-semibold"><span className="sm:hidden">3 Free Classes</span><span className="hidden sm:inline">3 Free Trial Classes</span></span><span className="hidden text-white/65 sm:inline">, with a free level check first</span></p>
            <Link href="/free-trial" className="btn btn-primary min-h-11 shrink-0 px-4 py-2.5 text-base">Claim</Link>
            <button onClick={() => { setClosed(true); try { sessionStorage.setItem("qtv-sticky-closed", "1"); } catch {} }} aria-label="Dismiss offer" className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-white/50 hover:text-white">✕</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
