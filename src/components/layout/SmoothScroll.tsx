"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { usePathname } from "next/navigation";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // ScrollTrigger housekeeping, also with reduced motion: layout changes when fonts swap,
  // when the splash leaves, and on real resizes (mobile URL-bar resizes are ignored).
  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });
    ScrollTrigger.normalizeScroll(false);
    let t: ReturnType<typeof setTimeout> | undefined;
    const refresh = () => ScrollTrigger.refresh();
    const onResize = () => { clearTimeout(t); t = setTimeout(refresh, 200); };
    let alive = true;
    document.fonts?.ready.then(() => alive && refresh());
    window.addEventListener("qtv:splash-done", refresh);
    window.addEventListener("resize", onResize);
    return () => {
      alive = false;
      clearTimeout(t);
      window.removeEventListener("qtv:splash-done", refresh);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Lenis runs only off the GSAP ticker (one rAF loop for scroll and animation). Touch scrolling stays native.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false, autoRaf: false });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, [pathname]);

  return <>{children}</>;
}
