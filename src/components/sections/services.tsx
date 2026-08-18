"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SERVICES } from "@/lib/content";
import { getServicePageByServiceId } from "@/lib/services-pages";
import { IconArrow } from "@/components/icons";
import { MaskText } from "@/components/ui/mask-text";
import { Parallax } from "@/components/ui/parallax";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Services() {
  const [active, setActive] = useState(0);
  const [openMobile, setOpenMobile] = useState<number | null>(0);
  const svc = SERVICES[active];

  return (
    <section id="services" className="scroll-mt-24 border-t border-line py-24 md:py-40">
      <div className="u-container">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-fg-mute">(02)</span>
          <span className="u-kicker">Services / Capabilities</span>
        </div>

        <h2 className="mt-8 max-w-[14ch] text-[length:var(--text-h2)] font-semibold tracking-[-0.03em]">
          <MaskText>Шесть направлений.</MaskText>
          <MaskText delay={0.08}>Одна система.</MaskText>
        </h2>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* List */}
          <ul className="border-t border-line">
            {SERVICES.map((s, i) => {
              const isActive = active === i;
              const isOpen = openMobile === i;
              return (
                <li key={s.id} className="border-b border-line">
                  {/* Row */}
                  <button
                    className="group flex w-full items-center gap-5 py-6 text-left"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => {
                      setActive(i);
                      setOpenMobile(isOpen ? null : i);
                    }}
                    aria-expanded={isOpen}
                    aria-controls={`svc-panel-${s.id}`}
                  >
                    <span className={`font-mono text-xs transition-colors ${isActive ? "text-fg" : "text-fg-mute"}`}>
                      {s.index}
                    </span>
                    <span className="flex-1">
                      <span className="mb-0.5 block font-mono text-[0.7rem] uppercase tracking-[0.2em] text-fg-mute">
                        {s.en}
                      </span>
                      <span
                        className={`block font-display text-2xl font-semibold tracking-tight transition-colors duration-300 md:text-[2rem] ${
                          isActive ? "text-fg" : "text-fg-dim group-hover:text-fg"
                        }`}
                      >
                        {s.title}
                      </span>
                    </span>
                    <IconArrow
                      className={`shrink-0 transition-all duration-300 ${
                        isActive ? "translate-x-0 text-fg opacity-100" : "-translate-x-1 text-fg-mute opacity-0 group-hover:opacity-100"
                      }`}
                    />
                  </button>

                  {/* Mobile inline detail */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`svc-panel-${s.id}`}
                        className="overflow-hidden lg:hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                      >
                        <div className="pb-7">
                          <p className="text-fg-dim">{s.result}</p>
                          <ul className="mt-4 flex flex-wrap gap-2">
                            {s.deliverables.map((d) => (
                              <li key={d} className="rounded-full border border-line px-3 py-1 text-xs text-fg-dim">{d}</li>
                            ))}
                          </ul>
                          {getServicePageByServiceId(s.id) && (
                            <Link
                              href={`/services/${getServicePageByServiceId(s.id)!.slug}`}
                              className="mt-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-fg-mute transition-colors hover:text-fg"
                            >
                              Подробнее об услуге
                              <IconArrow className="h-4 w-4" />
                            </Link>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          {/* Sticky detail panel (desktop) */}
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <div className="relative overflow-hidden rounded-2xl border border-line bg-ink-1 p-8">
                <Parallax amount={28} className="pointer-events-none absolute -right-4 -top-10">
                  <span className="font-display text-[10rem] font-bold leading-none text-white/[0.03]">
                    {svc.index}
                  </span>
                </Parallax>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={svc.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-fg-mute">{svc.en}</span>
                    <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">{svc.title}</h3>
                    <p className="mt-4 text-fg-dim">{svc.result}</p>
                    <div className="mt-7 h-px w-full bg-line" />
                    <ul className="mt-6 grid grid-cols-2 gap-3">
                      {svc.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-2 text-sm text-fg-dim">
                          <span className="h-1 w-1 rounded-full bg-silver" />
                          {d}
                        </li>
                      ))}
                    </ul>
                    {getServicePageByServiceId(svc.id) && (
                      <Link
                        href={`/services/${getServicePageByServiceId(svc.id)!.slug}`}
                        className="mt-7 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-fg-mute transition-colors hover:text-fg"
                      >
                        Подробнее об услуге
                        <IconArrow className="h-4 w-4" />
                      </Link>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
