import { WHY } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { MaskText } from "@/components/ui/mask-text";

const WITHOUT = [
  "5–10 разных подрядчиков",
  "Разный стиль и рассинхрон",
  "Время уходит на координацию",
  "Никто не отвечает за результат целиком",
];
const WITH = [
  "Все специалисты в одной команде",
  "Единый стиль во всех точках",
  "Вы фокусируетесь на бизнесе",
  "Ответственность за систему целиком",
];

export function Why() {
  return (
    <section id="why" className="scroll-mt-24 border-t border-line py-24 md:py-40">
      <div className="u-container">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-fg-mute">(07)</span>
          <span className="u-kicker">Why Astra</span>
        </div>
        <h2 className="mt-8 max-w-[18ch] text-[length:var(--text-h2)] font-semibold tracking-[-0.03em]">
          <MaskText>Одна команда вместо десяти подрядчиков.</MaskText>
        </h2>

        {/* Comparison */}
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-line bg-ink-1/50 p-8">
              <span className="u-kicker">Обычный путь</span>
              <ul className="mt-6 flex flex-col gap-4">
                {WITHOUT.map((w) => (
                  <li key={w} className="flex items-center gap-3 text-fg-mute">
                    <span className="h-px w-4 bg-fg-mute" />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative h-full overflow-hidden rounded-2xl border border-line-strong bg-ink-2 p-8">
              <div className="u-grid-bg absolute inset-0 opacity-40" />
              <span className="u-kicker text-fg">С Astra Agency</span>
              <ul className="relative mt-6 flex flex-col gap-4">
                {WITH.map((w) => (
                  <li key={w} className="flex items-center gap-3 text-fg">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0 text-silver">
                      <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Advantages */}
        <div className="mt-4 grid gap-px md:grid-cols-4">
          {WHY.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.05}>
              <div className="h-full border-t border-line py-8 pr-4">
                <span className="font-mono text-xs text-fg-mute">0{i + 1}</span>
                <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">{it.title}</h3>
                <p className="mt-2 text-sm text-fg-dim">{it.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
