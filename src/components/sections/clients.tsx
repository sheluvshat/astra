"use client";

import { CLIENTS, CLIENT_STATS, type Client } from "@/lib/content";
import { IconArrowUpRight, IconInstagram } from "@/components/icons";
import { MaskText } from "@/components/ui/mask-text";
import { Reveal } from "@/components/ui/reveal";
import { Counter } from "@/components/ui/counter";

/** Two-letter monogram from the brand name (Cyrillic-safe). */
function monogram(name: string) {
  const words = name.split(/\s+/).filter(Boolean);
  return (words.length > 1 ? words[0][0] + words[1][0] : name.slice(0, 2)).toUpperCase();
}

function ClientCard({ c }: { c: Client }) {
  return (
    <a
      href={`https://instagram.com/${c.handle}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col justify-between gap-6 rounded-xl border border-line bg-ink-1 p-5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-line-strong hover:bg-ink-2"
    >
      <div className="flex items-start gap-3.5">
        <span className="relative grid h-11 w-11 shrink-0 place-items-center">
          {/* Brand-coloured halo — the only colour in an otherwise silver grid */}
          <span
            aria-hidden
            className="absolute inset-0 rounded-full opacity-45 blur-[7px] transition-opacity duration-500 group-hover:opacity-90"
            style={{ background: `radial-gradient(circle, ${c.accent} 0%, transparent 70%)` }}
          />
          {c.avatar ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={c.avatar}
              alt={`Профиль ${c.name}`}
              className="relative h-11 w-11 rounded-full border border-line-strong object-cover"
              loading="lazy"
            />
          ) : (
            <span
              aria-hidden
              className={`relative grid h-11 w-11 place-items-center rounded-full border bg-gradient-to-br font-display text-[0.8rem] font-semibold tracking-tight text-fg-dim transition-colors duration-500 group-hover:text-fg ${c.tint}`}
              style={{ borderColor: `${c.accent}59` }}
            >
              {monogram(c.name)}
            </span>
          )}
        </span>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate font-display text-[1.05rem] font-semibold tracking-tight text-fg-dim transition-colors duration-300 group-hover:text-fg">
              {c.name}
            </h3>
            <IconArrowUpRight className="h-3.5 w-3.5 shrink-0 -translate-x-1 text-fg-mute opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
          </div>
          <div className="mt-0.5 flex items-center gap-1 text-fg-mute">
            <IconInstagram className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate font-mono text-[0.7rem]">@{c.handle}</span>
          </div>
          <p className="mt-2 text-[0.82rem] leading-snug text-fg-mute">{c.niche}</p>
        </div>
      </div>

      <div>
        <div className="flex items-end justify-between gap-3">
          <div>
            <Counter
              value={c.followers}
              className="block font-display text-2xl font-semibold tracking-tight text-fg"
            />
            <div className="mt-0.5 font-mono text-[0.65rem] uppercase tracking-widest text-fg-mute">
              подписчиков
            </div>
          </div>
          {c.result && (
            <span className="text-right text-[0.8rem] leading-tight text-fg-dim">{c.result}</span>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-4">
          {c.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-wide text-fg-mute"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}

export function Clients() {
  return (
    <section id="clients" className="scroll-mt-24 border-t border-line py-24 md:py-40">
      <div className="u-container">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-fg-mute">(05)</span>
          <span className="u-kicker">Clients / Performance &amp; Social</span>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="max-w-[18ch] text-[length:var(--text-h2)] font-semibold tracking-[-0.03em] lg:col-span-7">
            <MaskText>Бренды, которые растут</MaskText>
            <MaskText delay={0.08}>на нашей рекламе.</MaskText>
          </h2>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <p className="text-[length:var(--text-lead)] text-fg-dim">
              Проекты, которые ведёт performance-направление Astra: таргет, рекламные кабинеты
              и системный контент в социальных сетях — от медицины и бьюти до авто и ритейла.
            </p>
          </Reveal>
        </div>

        {/* Aggregate figures */}
        <div className="mt-14 grid grid-cols-3 gap-6 border-y border-line py-6">
          {CLIENT_STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <Counter
                value={s.value}
                className="block font-display text-2xl font-semibold tracking-tight text-fg md:text-3xl"
              />
              <div className="mt-1 text-xs text-fg-mute md:text-sm">{s.label}</div>
            </Reveal>
          ))}
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CLIENTS.map((c, i) => (
            <Reveal as="li" key={c.handle} delay={(i % 3) * 0.06} className="h-full">
              <ClientCard c={c} />
            </Reveal>
          ))}
        </ul>

        <p className="mt-8 font-mono text-[0.7rem] leading-relaxed text-fg-mute">
          Метрики и отчёты по каждому проекту предоставляем на брифе.
        </p>
      </div>
    </section>
  );
}
