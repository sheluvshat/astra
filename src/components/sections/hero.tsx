"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Constellation } from "@/components/constellation";
import { Button } from "@/components/ui/button";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduced = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section id="top" className="u-noise relative flex min-h-dvh flex-col justify-center overflow-hidden pt-28 pb-16">
      {/* Interactive constellation backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 opacity-90">
          <Constellation />
        </div>
        {/* vignette so type stays legible */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_45%,transparent,var(--color-ink-0)_88%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-0 to-transparent" />
      </div>

      <div className="u-container relative z-10">
        {/* Kicker */}
        <motion.div {...rise(0)} className="mb-8 flex items-center gap-3">
          <span className="h-px w-8 bg-line-strong" />
          <span className="u-kicker">Digital growth partner · Astra Agency</span>
        </motion.div>

        {/* Headline */}
        <h1 className="max-w-[16ch] text-[length:var(--text-hero)] font-semibold leading-[0.98] tracking-[-0.035em] [overflow-wrap:break-word]">
          <motion.span {...rise(0.06)} className="block">Создаём цифровую основу бизнеса,</motion.span>
          <motion.span {...rise(0.14)} className="block">которую невозможно</motion.span>
          <motion.span {...rise(0.22)} className="block u-silver">не&nbsp;заметить.</motion.span>
        </h1>

        {/* Sub + CTA row */}
        <div className="mt-10 grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-end">
          <motion.p {...rise(0.32)} className="max-w-xl text-[length:var(--text-lead)] text-fg-dim">
            Берём на себя всё, что связано с вашим бизнесом в цифровой среде: от брендинга и сайта до контента, социальных сетей и рекламы. Вы развиваете свой бизнес — мы создаём и упаковываем его присутствие в интернете.
          </motion.p>

          <motion.div {...rise(0.4)} className="flex flex-wrap items-center gap-3 md:justify-end">
            <Button href="#contact" variant="primary">Обсудить проект</Button>
            <Button href="#sites" variant="ghost">Смотреть работы</Button>
          </motion.div>
        </div>
      </div>

      {/* Bottom meta row — coordinate-system motif */}
      <motion.div
        {...rise(0.55)}
        className="u-container relative z-10 mt-16 flex items-center justify-between border-t border-line pt-5"
      >
        <span className="u-kicker">Strategy — Brand — Digital — Content — Growth</span>
        <span className="hidden items-center gap-2 text-fg-mute sm:flex">
          <span className="font-mono text-xs">SCROLL</span>
          <motion.span
            aria-hidden
            animate={reduced ? {} : { y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="inline-block"
          >
            ↓
          </motion.span>
        </span>
      </motion.div>
    </section>
  );
}
