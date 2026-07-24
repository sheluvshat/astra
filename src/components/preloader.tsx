"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const PATHS = [
  "M46,10 L62,10 L30,110 L14,110 Z",
  "M82,20 L86,38 L104,42 L86,46 L82,64 L78,46 L60,42 L78,38 Z",
  "M74,108 L92,74 L96,108 Z",
];

/**
 * First-visit intro. The Astra mark draws itself in silver, then the curtain
 * lifts. Shown once per browser session; skipped for reduced motion.
 */
export function Preloader() {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (reduced) return;
    // Defer to the next frame so this isn't a synchronous setState-in-effect.
    const raf = requestAnimationFrame(() => {
      if (sessionStorage.getItem("astra-intro")) return;
      sessionStorage.setItem("astra-intro", "1");
      setShow(true);
    });
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => setShow(false), 2200);
    return () => clearTimeout(t);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-ink-0"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.svg
            viewBox="0 0 120 120"
            className="h-24 w-24"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <defs>
              <linearGradient id="preloader-chrome" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="0.5" stopColor="#a5abb8" />
                <stop offset="1" stopColor="#eef1f6" />
              </linearGradient>
            </defs>
            {PATHS.map((d, i) => (
              <motion.path
                key={i}
                d={d}
                fill="url(#preloader-chrome)"
                stroke="url(#preloader-chrome)"
                strokeWidth={2}
                strokeLinejoin="round"
                initial={{ pathLength: 0, fillOpacity: 0 }}
                animate={{ pathLength: 1, fillOpacity: 0.9 }}
                transition={{
                  pathLength: { duration: 1.1, delay: 0.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] },
                  fillOpacity: { duration: 0.5, delay: 1.35 + i * 0.05 },
                }}
              />
            ))}
          </motion.svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
