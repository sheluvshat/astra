"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Route transition. A silver-black curtain retracts upward on every
 * navigation, revealing the page. The content itself is NOT transformed
 * (that would break `position: fixed` on the nav) — only the overlay moves.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();

  return (
    <>
      {!reduced && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[999] bg-ink-0"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          style={{ transformOrigin: "top" }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="absolute inset-x-0 bottom-0 h-px bg-line-strong" />
        </motion.div>
      )}
      {children}
    </>
  );
}
