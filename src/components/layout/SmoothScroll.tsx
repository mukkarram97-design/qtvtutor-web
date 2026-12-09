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
    // One refresh once both the web fonts and the homepage splash (if any) are done.
    let alive = true;
    const w = window as unknown as { __qtvSplashDone?: boolean };
    const splash = document.querySelector("[data-splash]") && !w.__qtvSplashDone
      ? new Promise<void>((res) => window.addEventListener("qtv:splash-done", () => res(), { once: true }))
      : Promise.resolve();
    Promise.all([document.fonts?.ready ?? Promise.resolve(), splash]).then(() => alive && refresh());
    window.addEventListener("resize", onResize);
    return () => {
      alive = false;
      clearTimeout(t);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Liquid blobs only animate while on screen.
  useEffect(() => {
    const blobs = document.querySelectorAll<HTMLElement>(".blob");
    if (!blobs.length) return;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle("is-off", !e.isIntersecting)), { rootMargin: "100px" });
    blobs.forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, [pathname]);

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
