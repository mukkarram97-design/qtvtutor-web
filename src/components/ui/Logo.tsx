"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

/** Uses /public/brand/logo.svg, then the live-site logo, then a typeset wordmark. */
export default function Logo({ className = "" }: { className?: string }) {
  const [step, setStep] = useState(0);
  const ref = useRef<HTMLImageElement>(null);
  const srcs = [site.logo, site.logoFallback];

  // An image can fail before React hydrates and attaches onError — check once mounted.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setStep((s) => s + 1);
  }, [step]);

  if (step >= srcs.length) {
    return (
      <span className={`inline-flex items-baseline font-display text-2xl leading-none ${className}`} aria-label="QTV Tutor">
        <span className="text-gold">QTV</span><span className="text-deep">tutor</span>
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img ref={ref} key={step} src={srcs[step]} onError={() => setStep(step + 1)} alt="QTV Tutor" width={150} height={36} className={`h-9 w-auto ${className}`} />
  );
}
