import { TESTIMONIALS } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { MaskText } from "@/components/ui/mask-text";

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-24 border-t border-line py-24 md:py-40">
      <div className="u-container">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-fg-mute">(08)</span>
          <span className="u-kicker">Testimonials</span>
        </div>
        <h2 className="mt-8 max-w-[16ch] text-[length:var(--text-h2)] font-semibold tracking-[-0.03em]">
          <MaskText>Нам доверяют</MaskText>
          <MaskText delay={0.08}>упаковку бизнеса.</MaskText>
        </h2>

        {/* TODO: replace with real testimonials + client logos (src/lib/content.ts) */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={(i % 2) * 0.08}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-line bg-ink-1/50 p-8 transition-colors duration-300 hover:border-line-strong">
                <blockquote className="text-[length:var(--text-lead)] leading-relaxed text-fg">
                  «{t.quote}»
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-line-strong font-mono text-xs text-fg-dim">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-fg">{t.name}</span>
                    <span className="block text-xs text-fg-mute">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
