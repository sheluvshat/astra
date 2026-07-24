"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Logo } from "@/components/logo";
import { Magnetic } from "@/components/ui/magnetic";
import { NAV_LINKS } from "@/lib/content";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ${
          scrolled ? "border-b border-line bg-ink-0/70 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <nav className="u-container flex h-16 items-center justify-between">
          <Link href="/" aria-label="Astra Agency — на главную">
            <Logo />
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Magnetic strength={0.2}>
                  <Link
                    href={l.href}
                    className="block rounded-full px-4 py-2 text-sm text-fg-dim transition-colors hover:text-fg"
                  >
                    {l.label}
                  </Link>
                </Magnetic>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <Magnetic strength={0.25}>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm text-fg transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-fg hover:bg-white/[0.06] hover:shadow-[0_10px_32px_-12px_rgba(215,219,226,0.5)]"
              >
                Обсудить проект
              </Link>
            </Magnetic>
          </div>

          {/* Mobile trigger */}
          <button
            className="relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-[5px] md:hidden"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`h-px w-6 bg-fg transition-transform duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`} />
            <span className={`h-px w-6 bg-fg transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`h-px w-6 bg-fg transition-transform duration-300 ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
          </button>
        </nav>
      </div>

      {/* Mobile overlay — composed for mobile, not a shrunk desktop */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col bg-ink-0 md:hidden"
            initial={reduced ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduced ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduced ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <ul className="mt-auto flex flex-col gap-2 px-6 pb-6">
              {NAV_LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06 }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-line py-4 font-display text-3xl tracking-tight text-fg"
                  >
                    <span className="mr-3 font-mono text-xs text-fg-mute">0{i + 1}</span>
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="px-6 pb-10">
              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center rounded-full bg-fg px-6 py-4 text-ink-0"
              >
                Обсудить проект
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
