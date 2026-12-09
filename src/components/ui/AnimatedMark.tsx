"use client";
import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import { markMotion, type MarkMode } from "@/lib/markMotion";
import LogoMark, { type MarkVariant } from "./LogoMark";

/**
 * The QTV mark with the shared motion (src/lib/markMotion.ts).
 * Put size / position classes in className: they go on the wrapper, and the motion moves the <svg> inside it.
 */
export default function AnimatedMark({
  className = "",
  variant = "color",
  swoosh,
  mode = "scroll",
  parallax = true,
}: {
  className?: string;
  variant?: MarkVariant;
  swoosh?: string;
  mode?: MarkMode;
  parallax?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => { if (ref.current) markMotion(ref.current, { mode, parallax }); }, { scope: ref });
  return (
    <span ref={ref} aria-hidden data-reveal className={`block ${className}`}>
      <LogoMark variant={variant} swoosh={swoosh} className="block h-full w-full" />
    </span>
  );
}
