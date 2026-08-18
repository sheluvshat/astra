import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/sections/nav";
import { Footer } from "@/components/sections/footer";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { IconArrow } from "@/components/icons";
import { SERVICE_PAGES } from "@/lib/services-pages";

const SITE = "https://astra.kg";

export const metadata: Metadata = {
  title: { absolute: "Услуги — Astra Agency" },
  description:
    "Разработка сайтов, брендинг, SMM, реклама, видеопродакшн и упаковка бизнеса под ключ. Полный цикл в одной команде — Бишкек и вся Кыргызстан.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Услуги — Astra Agency",
    description: "Полный цикл digital-услуг в одной команде: бренд, сайт, контент, реклама.",
    url: `${SITE}/services`,
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Главная", item: SITE },
        { "@type": "ListItem", position: 2, name: "Услуги", item: `${SITE}/services` },
      ],
    },
    {
      "@type": "ItemList",
      itemListElement: SERVICE_PAGES.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.h1,
        url: `${SITE}/services/${p.slug}`,
      })),
    },
  ],
};

export default function ServicesIndex() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav />
      <main className="pt-28">
        <div className="u-container">
          <nav aria-label="Хлебные крошки" className="font-mono text-xs uppercase tracking-[0.2em] text-fg-mute">
            <Link href="/" className="transition-colors hover:text-fg">Главная</Link>
            <span aria-hidden className="px-2">/</span>
            <span className="text-fg-dim">Услуги</span>
          </nav>

          <header className="mt-10 border-b border-line pb-12">
            <Reveal>
              <h1 className="max-w-[20ch] text-[length:var(--text-display)] font-semibold leading-[1.02] tracking-[-0.035em]">
                Услуги Astra Agency
              </h1>
              <p className="mt-8 max-w-2xl text-[length:var(--text-lead)] text-fg-dim">
                Шесть направлений, которые работают по отдельности и усиливают друг друга
                вместе. Можно взять одно, можно собрать бизнес целиком.
              </p>
            </Reveal>
          </header>

          <div className="mt-12 border-t border-line">
            {SERVICE_PAGES.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.05}>
                <Link
                  href={`/services/${p.slug}`}
                  className="group grid gap-4 border-b border-line py-10 transition-colors hover:bg-white/[0.015] md:grid-cols-[0.1fr_0.9fr_1.2fr_auto] md:items-center md:gap-10"
                >
                  <span className="font-mono text-xs text-fg-mute">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-fg-dim transition-colors group-hover:text-fg md:text-3xl">
                    {p.short}
                  </h2>
                  <p className="text-sm text-fg-mute">{p.lead}</p>
                  <IconArrow className="hidden h-6 w-6 shrink-0 text-fg-mute transition-all group-hover:translate-x-1 group-hover:text-fg md:block" />
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-20 mb-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-ink-1 p-8 md:flex-row md:items-center md:p-12">
              <h2 className="max-w-md text-[length:var(--text-h3)] font-semibold tracking-tight">
                Не знаете, с чего начать? Разберём задачу и подскажем.
              </h2>
              <Button href="/#contact" variant="primary">Оставить заявку</Button>
            </div>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
