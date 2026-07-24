"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

/**
 * Counts a numeric value up from zero when it scrolls into view, preserving
 * any prefix/suffix (e.g. "6+", "360°", "14 дн"). Non-numeric values render
 * as-is. Respects reduced motion.
 */
export function Counter({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });

  const m = value.match(/^(\D*)(\d[\d.,]*)(.*)$/);
  const prefix = m?.[1] ?? "";
  const numStr = m?.[2] ?? "";
  const suffix = m?.[3] ?? "";
  const target = m ? parseInt(numStr.replace(/[.,\s]/g, ""), 10) : NaN;

  const [n, setN] = useState(0);

  useEffect(() => {
    if (reduced || !inView || Number.isNaN(target)) return;
    let raf = 0;
    let start: number | null = null;
    const dur = 1300;
    const tick = (t: number) => {
      if (start === null) start = t;
      const p = Math.min((t - start) / dur, 1);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, reduced]);

  if (Number.isNaN(target)) {
    return <span ref={ref} className={className}>{value}</span>;
  }

  return (
    <span ref={ref} className={className}>
      {prefix}
      {reduced ? target : n}
      {suffix}
    </span>
  );
}
