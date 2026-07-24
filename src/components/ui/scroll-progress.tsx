"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Thin silver progress line fixed at the very top, filling with scroll.
 * Site-wide, non-interactive.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[200] h-[2px] origin-left bg-silver/70"
    />
  );
}
