import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/sections/nav";
import { Footer } from "@/components/sections/footer";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { IconArrow } from "@/components/icons";
import { CASES, getCase } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) return { title: "Кейс не найден" };
  return {
    title: `${c.title} — кейс`,
    description: c.overview,
    openGraph: { title: `${c.title} — Astra Agency`, description: c.overview },
  };
}

export default async function CasePage({ params }: Params) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();

  const idx = CASES.findIndex((x) => x.slug === slug);
  const next = CASES[(idx + 1) % CASES.length];

  return (
    <>
      <Nav />
      <main className="pt-28">
        <article className="u-container">
          {/* Back */}
          <Link href="/#work" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-fg-mute transition-colors hover:text-fg">
            <span aria-hidden>←</span> Все работы
          </Link>

          {/* Header */}
          <header className="mt-10 border-b border-line pb-12">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="u-kicker">{c.industry}</span>
                <span className="text-fg-mute">·</span>
                <span className="font-mono text-xs text-fg-mute">{c.year}</span>
              </div>
              <h1 className="mt-6 text-[length:var(--text-display)] font-semibold leading-[0.98] tracking-[-0.035em]">
                {c.title}
              </h1>
              <div className="mt-8 flex flex-wrap items-center gap-2">
                {c.services.map((s) => (
                  <span key={s} className="rounded-full border border-line px-3 py-1 font-mono text-[0.65rem] uppercase tracking-wide text-fg-dim">
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
          </header>

          {/* Visual — TODO: replace gradient placeholder with a real case visual */}
          <Reveal>
            <div className={`relative mt-12 aspect-[16/8] w-full overflow-hidden rounded-2xl border border-line bg-gradient-to-br ${c.tint}`}>
              <div className="u-grid-bg absolute inset-0 opacity-50" />
              <span className="absolute bottom-6 left-6 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-fg-mute">
                Visual placeholder — замените на реальный кейс
              </span>
            </div>
          </Reveal>

          {/* Body */}
          <div className="mt-16 grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
            <Reveal>
              <p className="text-[length:var(--text-lead)] text-fg">{c.overview}</p>
            </Reveal>
            <Reveal delay={0.08} className="flex flex-col gap-10">
              <Block label="Задача" text={c.challenge} />
              <Block label="Решение" text={c.approach} />
            </Reveal>
          </div>

          {/* Outcomes */}
          <div className="mt-20 grid grid-cols-1 gap-px border-t border-line sm:grid-cols-3">
            {c.outcomes.map((o, i) => (
              <Reveal key={o.label} delay={i * 0.06}>
                <div className="py-8 pr-6">
                  <div className="font-display text-4xl font-semibold tracking-tight md:text-5xl">{o.value}</div>
                  <div className="mt-2 text-sm text-fg-mute">{o.label}</div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* CTA */}
          <Reveal>
            <div className="mt-20 flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-ink-1 p-8 md:flex-row md:items-center md:p-12">
              <h2 className="max-w-md text-[length:var(--text-h3)] font-semibold tracking-tight">
                Хотите такой же результат для своего бизнеса?
              </h2>
              <Button href="/#contact" variant="primary">Обсудить проект</Button>
            </div>
          </Reveal>
        </article>

        {/* Next case */}
        <Link href={`/work/${next.slug}`} className="group mt-24 block border-t border-line py-16 transition-colors hover:bg-white/[0.015]">
          <div className="u-container flex items-center justify-between gap-6">
            <div>
              <span className="u-kicker">Следующий кейс</span>
              <div className="mt-3 font-display text-3xl font-semibold tracking-tight text-fg-dim transition-colors group-hover:text-fg md:text-5xl">
                {next.title}
              </div>
            </div>
            <IconArrow className="h-7 w-7 shrink-0 text-fg-mute transition-all group-hover:translate-x-1 group-hover:text-fg" />
          </div>
        </Link>
      </main>
      <Footer />
    </>
  );
}

function Block({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <span className="u-kicker">{label}</span>
      <p className="mt-4 text-fg-dim">{text}</p>
    </div>
  );
}
