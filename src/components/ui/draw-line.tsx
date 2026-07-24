"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Hairline that draws itself left-to-right when scrolled into view.
 */
export function DrawLine({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={`h-px w-full origin-left bg-line ${className}`}
      initial={reduced ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
    />
  );
}
