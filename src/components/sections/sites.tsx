"use client";

import { SITES, type Site } from "@/lib/content";
import { IconArrowUpRight } from "@/components/icons";
import { MaskText } from "@/components/ui/mask-text";
import { Reveal } from "@/components/ui/reveal";

/**
 * Browser-chrome preview. Renders a real screenshot when `image` is set,
 * otherwise a typographic mock built from the site's own hero line — so the
 * card never looks like a missing asset.
 */
function Preview({ s }: { s: Site }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-line bg-ink-0">
      {/* Chrome bar */}
      <div className="flex items-center gap-2 border-b border-line bg-ink-2/80 px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <i className="block h-2 w-2 rounded-full bg-white/15" />
          <i className="block h-2 w-2 rounded-full bg-white/15" />
          <i className="block h-2 w-2 rounded-full bg-white/15" />
        </span>
        <span className="ml-1 flex-1 truncate rounded-md bg-black/30 px-2.5 py-1 font-mono text-[0.6rem] text-fg-mute">
          {s.domain}
        </span>
      </div>

      {/* Viewport */}
      <div className="relative h-[calc(100%-33px)] w-full overflow-hidden">
        {s.image ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={s.image}
            alt={`Скриншот сайта ${s.name}`}
            className="h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            loading="lazy"
          />
        ) : (
          <div className={`h-full w-full bg-gradient-to-br ${s.tint}`}>
            <div className="u-grid-bg absolute inset-0 opacity-50" />
            <div className="relative flex h-full flex-col justify-center px-6 md:px-8">
              <span className="u-kicker text-[0.6rem]">{s.industry}</span>
              <p className="mt-3 max-w-[22ch] font-display text-lg font-semibold leading-tight tracking-tight text-fg-dim transition-colors duration-500 group-hover:text-fg md:text-xl">
                {s.headline}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Hover affordance */}
      <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full border border-line-strong bg-ink-0/85 px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-widest text-fg opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:translate-y-1.5">
        Открыть сайт
        <IconArrowUpRight className="h-3 w-3" />
      </span>
    </div>
  );
}

function SiteCard({ s }: { s: Site }) {
  return (
    <a
      href={s.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-xl border border-line bg-ink-1 p-3 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-line-strong hover:bg-ink-2"
    >
      <Preview s={s} />

      <div className="flex items-start justify-between gap-4 px-2 pb-1 pt-5">
        <div className="min-w-0">
          <h3 className="font-display text-xl font-semibold tracking-tight text-fg-dim transition-colors duration-300 group-hover:text-fg md:text-2xl">
            {s.name}
          </h3>
          <p className="mt-1 text-sm text-fg-mute">{s.industry}</p>
        </div>
        <span className="mt-1 flex shrink-0 items-center gap-1 font-mono text-[0.7rem] text-fg-mute transition-colors group-hover:text-fg">
          {s.domain}
          <IconArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
        </span>
      </div>

      <p className="px-2 text-sm leading-relaxed text-fg-dim">{s.summary}</p>

      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line px-2 pt-4">
        {s.tags.map((t) => (
          <span
            key={t}
            className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-wide text-fg-mute"
          >
            {t}
          </span>
        ))}
      </div>
    </a>
  );
}

export function Sites() {
  return (
    <section id="sites" className="scroll-mt-24 border-t border-line py-24 md:py-40">
      <div className="u-container">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-fg-mute">(04)</span>
          <span className="u-kicker">Live Sites</span>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="max-w-[16ch] text-[length:var(--text-h2)] font-semibold tracking-[-0.03em] lg:col-span-7">
            <MaskText>Сайты, которые уже</MaskText>
            <MaskText delay={0.08}>работают в бою.</MaskText>
          </h2>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <p className="text-[length:var(--text-lead)] text-fg-dim">
              Не картинки в портфолио, а живые проекты — нажмите на карточку и откройте сайт целиком.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {SITES.map((s, i) => (
            <Reveal as="li" key={s.url} delay={i * 0.08}>
              <SiteCard s={s} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
