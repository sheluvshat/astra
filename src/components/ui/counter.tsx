"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

/**
 * Counts a numeric value up from zero when it scrolls into view, preserving
 * any prefix/suffix (e.g. "6+", "360°", "14 дн"). Keeps the source formatting
 * of the number itself — decimals ("28,6 тыс.") and thousands grouping
 * ("6 421") are reproduced on every frame. Non-numeric values render as-is.
 * Respects reduced motion.
 */
export function Counter({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });

  // Number token may contain inner spaces/separators ("1 134", "28,6")
  const m = value.match(/^(\D*)([\d\s.,]*\d)(.*)$/);
  const prefix = m?.[1] ?? "";
  const numStr = m?.[2] ?? "";
  const suffix = m?.[3] ?? "";

  // A trailing ",6" / ".6" is a decimal part; anything else is grouping noise.
  const dec = numStr.match(/[.,](\d{1,2})$/);
  const decimals = dec ? dec[1].length : 0;
  const decSep = dec ? numStr[numStr.length - decimals - 1] : "";
  const grouped = /\s/.test(numStr);

  const target = m
    ? parseFloat(
        decimals
          ? `${numStr.slice(0, -decimals - 1).replace(/[\s.,]/g, "")}.${dec![1]}`
          : numStr.replace(/[\s.,]/g, "")
      )
    : NaN;

  const format = (v: number) => {
    const [int, frac] = v.toFixed(decimals).split(".");
    const head = grouped ? int.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : int;
    return frac ? head + decSep + frac : head;
  };

  const [n, setN] = useState(0);

  useEffect(() => {
    if (reduced || !inView || Number.isNaN(target)) return;
    let raf = 0;
    let start: number | null = null;
    const dur = 1300;
    const tick = (t: number) => {
      if (start === null) start = t;
      const p = Math.min((t - start) / dur, 1);
      setN((1 - Math.pow(1 - p, 3)) * target);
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
      {format(reduced ? target : n)}
      {suffix}
    </span>
  );
}
