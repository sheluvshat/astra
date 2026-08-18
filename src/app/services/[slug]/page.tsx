import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/sections/nav";
import { Footer } from "@/components/sections/footer";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { IconArrow } from "@/components/icons";
import { SERVICE_PAGES, getServicePage } from "@/lib/services-pages";

const SITE = "https://astra.kg";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICE_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getServicePage(slug);
  if (!p) return { title: "Услуга не найдена" };
  return {
    title: { absolute: p.metaTitle },
    description: p.metaDescription,
    alternates: { canonical: `/services/${p.slug}` },
    openGraph: {
      title: p.metaTitle,
      description: p.metaDescription,
      url: `${SITE}/services/${p.slug}`,
      type: "website",
    },
  };
}

export default async function ServicePageView({ params }: Params) {
  const { slug } = await params;
  const p = getServicePage(slug);
  if (!p) notFound();

  const related = p.related
    .map((s) => getServicePage(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: p.h1,
        description: p.metaDescription,
        url: `${SITE}/services/${p.slug}`,
        provider: { "@id": `${SITE}/#organization` },
        areaServed: { "@type": "Country", name: "Кыргызстан" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: p.short,
          itemListElement: p.includes.map((i) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: i.title, description: i.text },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Главная", item: SITE },
          { "@type": "ListItem", position: 2, name: "Услуги", item: `${SITE}/services` },
          { "@type": "ListItem", position: 3, name: p.short, item: `${SITE}/services/${p.slug}` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: p.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav />
      <main className="pt-28">
        <article className="u-container">
          <nav aria-label="Хлебные крошки" className="font-mono text-xs uppercase tracking-[0.2em] text-fg-mute">
            <Link href="/" className="transition-colors hover:text-fg">Главная</Link>
            <span aria-hidden className="px-2">/</span>
            <Link href="/services" className="transition-colors hover:text-fg">Услуги</Link>
            <span aria-hidden className="px-2">/</span>
            <span className="text-fg-dim">{p.short}</span>
          </nav>

          <header className="mt-10 border-b border-line pb-12">
            <Reveal>
              <h1 className="max-w-[18ch] text-[length:var(--text-display)] font-semibold leading-[1.02] tracking-[-0.035em]">
                {p.h1}
              </h1>
              <p className="mt-8 max-w-2xl text-[length:var(--text-lead)] text-fg-dim">{p.lead}</p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button href="/#contact" variant="primary">Обсудить задачу</Button>
                <Button href="/#work" variant="ghost">Посмотреть работы</Button>
              </div>
            </Reveal>
          </header>

          <section className="mt-16 grid gap-10 md:grid-cols-2 md:gap-16">
            {p.body.map((text, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p className="text-fg-dim">{text}</p>
              </Reveal>
            ))}
          </section>

          <section className="mt-24">
            <Reveal>
              <span className="u-kicker">Что входит</span>
              <h2 className="mt-4 text-[length:var(--text-h2)] font-semibold tracking-tight">
                Что вы получаете
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-px border-t border-line sm:grid-cols-2 lg:grid-cols-3">
              {p.includes.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.04}>
                  <div className="border-b border-line py-8 pr-6">
                    <h3 className="font-display text-lg font-semibold tracking-tight">{item.title}</h3>
                    <p className="mt-3 text-sm text-fg-mute">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="mt-24">
            <Reveal>
              <span className="u-kicker">Как работаем</span>
              <h2 className="mt-4 text-[length:var(--text-h2)] font-semibold tracking-tight">
                Порядок работы
              </h2>
            </Reveal>
            <ol className="mt-10 border-t border-line">
              {p.steps.map((step, i) => (
                <Reveal key={step.title} delay={i * 0.04}>
                  <li className="flex gap-6 border-b border-line py-7 md:gap-12">
                    <span className="font-mono text-xs text-fg-mute pt-1">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="grid flex-1 gap-2 md:grid-cols-[0.6fr_1fr] md:gap-8">
                      <h3 className="font-display text-lg font-semibold tracking-tight">{step.title}</h3>
                      <p className="text-sm text-fg-mute">{step.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </section>

          <section className="mt-24">
            <Reveal>
              <span className="u-kicker">Кому подходит</span>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {p.audience.map((a) => (
                  <li key={a} className="flex gap-3 rounded-xl border border-line bg-ink-1 p-5 text-sm text-fg-dim">
                    <IconArrow className="mt-0.5 h-4 w-4 shrink-0 text-fg-mute" />
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>

          <section className="mt-24">
            <Reveal>
              <span className="u-kicker">Вопросы</span>
              <h2 className="mt-4 text-[length:var(--text-h2)] font-semibold tracking-tight">
                Частые вопросы
              </h2>
            </Reveal>
            <dl className="mt-10 border-t border-line">
              {p.faq.map((f, i) => (
                <Reveal key={f.q} delay={i * 0.04}>
                  <div className="grid gap-3 border-b border-line py-7 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
                    <dt className="font-display text-lg font-semibold tracking-tight">{f.q}</dt>
                    <dd className="text-sm text-fg-mute">{f.a}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </section>

          <Reveal>
            <div className="mt-24 flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-ink-1 p-8 md:flex-row md:items-center md:p-12">
              <h2 className="max-w-md text-[length:var(--text-h3)] font-semibold tracking-tight">
                Разберём вашу задачу — бесплатно и без обязательств
              </h2>
              <Button href="/#contact" variant="primary">Оставить заявку</Button>
            </div>
          </Reveal>

          {related.length > 0 && (
            <section className="mt-24 pb-8">
              <span className="u-kicker">Смотрите также</span>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/services/${r.slug}`}
                    className="group rounded-xl border border-line p-6 transition-colors hover:bg-white/[0.02]"
                  >
                    <h3 className="font-display text-lg font-semibold tracking-tight text-fg-dim transition-colors group-hover:text-fg">
                      {r.short}
                    </h3>
                    <p className="mt-2 text-sm text-fg-mute">{r.lead.slice(0, 90)}…</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
