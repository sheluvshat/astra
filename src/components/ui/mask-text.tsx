"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";

/**
 * Editorial heading reveal — the text wipes up from behind a mask when it
 * enters the viewport.
 *
 * IntersectionObserver watches the OUTER span (kept in normal flow, never
 * transformed), and the inner span animates from that state. Observing the
 * transformed inner span directly deadlocks: it starts clipped out of the
 * mask, reads as "not in view", and never animates in.
 */
export function MaskText({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });

  if (reduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span ref={ref} className={`block overflow-hidden pb-[0.12em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "115%" }}
        animate={inView ? { y: 0 } : { y: "115%" }}
        transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}
