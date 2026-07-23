import { Reveal } from "@/components/ui/reveal";

const PIPELINE = ["Strategy", "Brand", "Digital", "Content", "Marketing", "Growth"];

export function About() {
  return (
    <section id="about" className="u-container scroll-mt-24 py-24 md:py-40">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs text-fg-mute">(01)</span>
        <span className="u-kicker">About / Positioning</span>
      </div>

      <div className="mt-10 grid gap-14 md:grid-cols-[1.3fr_1fr] md:gap-20">
        <Reveal>
          <h2 className="text-[length:var(--text-h2)] font-semibold leading-[1.02] tracking-[-0.03em]">
            Одна команда.<br />
            <span className="text-fg-mute">Вся цифровая-система</span><br />
            вашего бизнеса.
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col justify-end gap-8">
          <p className="text-[length:var(--text-lead)] text-fg-dim">
            Пока вы развиваете компанию, Astra берёт на себя всё остальное: сайт, бренд, контент,
            рекламу и присутствие в digital. Не нужно искать отдельных специалистов и контролировать
            десятки подрядчиков — вы работаете с одной сильной командой.
          </p>

          <div>
            <div className="mb-4 h-px w-full bg-line" />
            <ul className="flex flex-wrap items-center gap-x-2 gap-y-3">
              {PIPELINE.map((p, i) => (
                <li key={p} className="flex items-center gap-2">
                  <span className="font-mono text-sm text-fg">{p}</span>
                  {i < PIPELINE.length - 1 && <span className="text-fg-mute">→</span>}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
