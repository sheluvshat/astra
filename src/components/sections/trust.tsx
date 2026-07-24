"use client";

import { motion, useScroll, useVelocity, useTransform, useSpring, useReducedMotion } from "framer-motion";
import { TRUST_ITEMS, STATS } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { Counter } from "@/components/ui/counter";

export function Trust() {
  const items = [...TRUST_ITEMS, ...TRUST_ITEMS];
  const reduced = useReducedMotion();

  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const skewRaw = useTransform(velocity, [-2200, 0, 2200], [-7, 0, 7], { clamp: true });
  const skewX = useSpring(skewRaw, { stiffness: 200, damping: 30, mass: 0.4 });

  return (
    <section aria-label="Компетенции и показатели" className="border-y border-line py-8">
      {/* Capabilities marquee — replace with real client logos when available */}
      <div className="marquee-mask overflow-hidden">
        <motion.div style={reduced ? undefined : { skewX }}>
          <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
            {items.map((t, i) => (
              <span
                key={i}
                className="font-mono text-sm tracking-tight text-fg-mute"
                aria-hidden={i >= TRUST_ITEMS.length}
              >
                {t}
                <span className="ml-10 text-line-strong">/</span>
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Stats — TODO: replace with verifiable numbers */}
      <div className="u-container mt-8 grid grid-cols-2 gap-px overflow-hidden md:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06}>
            <div className="px-1 py-4">
              <Counter value={s.value} className="block font-display text-3xl font-semibold tracking-tight text-fg md:text-4xl" />
              <div className="mt-1 text-sm text-fg-mute">{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
