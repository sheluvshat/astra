"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { PROCESS } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { MaskText } from "@/components/ui/mask-text";

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 65%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section id="process" className="scroll-mt-24 border-t border-line py-24 md:py-40">
      <div className="u-container grid gap-14 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        {/* Sticky heading */}
        <div className="md:sticky md:top-28 md:h-fit">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-fg-mute">(04)</span>
            <span className="u-kicker">Process / How we work</span>
          </div>
          <h2 className="mt-8 text-[length:var(--text-h2)] font-semibold tracking-[-0.03em]">
            <MaskText>От идеи</MaskText>
            <MaskText delay={0.08}>до роста.</MaskText>
          </h2>
          <p className="mt-6 max-w-sm text-fg-dim">
            Прозрачный путь, где вы согласуете ключевые этапы, а рутину и координацию берём на себя.
          </p>
        </div>

        {/* Steps with progress rail */}
        <div ref={ref} className="relative pl-10">
          <div className="absolute left-[3px] top-2 bottom-2 w-px bg-line" />
          <motion.div
            className="absolute left-[3px] top-2 w-px origin-top bg-silver"
            style={{ scaleY, height: "calc(100% - 16px)" }}
          />
          <ul className="flex flex-col gap-14">
            {PROCESS.map((s) => (
              <li key={s.index} className="relative">
                <span className="absolute -left-[38px] top-2 h-[7px] w-[7px] rounded-full bg-fg ring-4 ring-ink-0" />
                <Reveal>
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-sm text-fg-mute">{s.index}</span>
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-fg-mute">{s.en}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight md:text-3xl">{s.title}</h3>
                  <p className="mt-3 max-w-md text-fg-dim">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
