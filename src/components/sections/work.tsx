"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { CASES } from "@/lib/content";
import { IconArrowUpRight } from "@/components/icons";
import { MaskText } from "@/components/ui/mask-text";

export function Work() {
  const [hovered, setHovered] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);

  // Пустой список — не рисуем заголовок над пустотой
  const hasCases = CASES.length > 0;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 26, mass: 0.5 });
  const y = useSpring(my, { stiffness: 220, damping: 26, mass: 0.5 });

  function onMove(e: React.MouseEvent) {
    const r = wrap.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  }

  if (!hasCases) return null;

  return (
    <section id="work" className="scroll-mt-24 border-t border-line py-24 md:py-40">
      <div className="u-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-fg-mute">(03)</span>
              <span className="u-kicker">Selected Work</span>
            </div>
            <h2 className="mt-8 max-w-[16ch] text-[length:var(--text-h2)] font-semibold tracking-[-0.03em]">
              <MaskText>Работы, которые</MaskText>
              <MaskText delay={0.08}>работают на бизнес.</MaskText>
            </h2>
          </div>
          {/* TODO: replace placeholder cases in src/lib/content.ts with real projects */}
        </div>

        <div ref={wrap} className="relative mt-14" onMouseMove={reduced ? undefined : onMove}>
          {/* Floating preview (desktop) */}
          {!reduced && (
            <AnimatePresence>
              {hovered !== null && (
                <motion.div
                  className="pointer-events-none absolute left-0 top-0 z-20 hidden h-56 w-80 overflow-hidden rounded-xl border border-line-strong lg:block"
                  style={{ x, y, translateX: "-50%", translateY: "-50%" }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className={`h-full w-full bg-gradient-to-br ${CASES[hovered].tint}`}>
                    <div className="u-grid-bg absolute inset-0 opacity-60" />
                    <div className="absolute bottom-4 left-4">
                      <div className="font-display text-lg font-semibold">{CASES[hovered].title}</div>
                      <div className="font-mono text-[0.65rem] uppercase tracking-widest text-fg-dim">
                        {CASES[hovered].result}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}

          <ul className="border-t border-line">
            {CASES.map((c, i) => (
              <li key={c.id} className="border-b border-line">
                <Link
                  href={`/work/${c.slug}`}
                  className="group grid grid-cols-1 items-start gap-4 py-8 md:grid-cols-12 md:items-center md:gap-6"
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(i)}
                  onBlur={() => setHovered(null)}
                >
                  {/* Mobile preview */}
                  <div className={`relative mb-2 aspect-[16/9] w-full overflow-hidden rounded-lg border border-line bg-gradient-to-br md:hidden ${c.tint}`}>
                    <div className="u-grid-bg absolute inset-0 opacity-60" />
                  </div>

                  <span className="font-mono text-xs text-fg-mute md:col-span-1">{String(i + 1).padStart(2, "0")}</span>

                  <div className="md:col-span-5">
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-fg-dim transition-colors duration-300 group-hover:text-fg md:text-[2.1rem]">
                      {c.title}
                    </h3>
                    <p className="mt-1 text-sm text-fg-mute">{c.industry}</p>
                  </div>

                  <div className="flex flex-wrap gap-2 md:col-span-3">
                    {c.services.map((s) => (
                      <span key={s} className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wide text-fg-mute">
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between md:col-span-3 md:justify-end md:gap-4">
                    <span className="text-sm text-fg-dim">{c.result}</span>
                    <IconArrowUpRight className="shrink-0 text-fg-mute transition-colors group-hover:text-fg" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
