import { Nav } from "@/components/sections/nav";
import { Hero } from "@/components/sections/hero";
import { Trust } from "@/components/sections/trust";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Work } from "@/components/sections/work";
import { Sites } from "@/components/sections/sites";
import { Clients } from "@/components/sections/clients";
import { Process } from "@/components/sections/process";
import { Why } from "@/components/sections/why";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";
import { Footer } from "@/components/sections/footer";
import { SectionRail } from "@/components/ui/section-rail";
import { CONTACTS, FAQ } from "@/lib/content";

const SITE = "https://astra.kg"; // TODO: replace with the real production domain

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      // ProfessionalService extends Organization, so this one node serves both
      // the brand entity and the local-business signals Google reads for
      // "услуга + город" queries.
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE}/#organization`,
      name: "Astra Agency",
      url: SITE,
      email: CONTACTS.email,
      telephone: CONTACTS.phoneE164,
      description:
        "Digital growth partner: стратегия, брендинг, разработка, контент и маркетинг в одной команде.",
      address: {
        "@type": "PostalAddress",
        streetAddress: CONTACTS.address.street,
        addressLocality: CONTACTS.address.city,
        addressRegion: CONTACTS.address.region,
        addressCountry: CONTACTS.address.country,
      },
      // Next генерирует это изображение из opengraph-image.tsx
      logo: `${SITE}/opengraph-image`,
      image: `${SITE}/opengraph-image`,
      areaServed: { "@type": "Country", name: "Кыргызстан" },
      knowsLanguage: ["ru", "en"],
      priceRange: "$$",
      serviceType: [
        "Разработка сайтов",
        "Брендинг и фирменный стиль",
        "Digital-маркетинг",
        "SMM и контент",
        "Видеопродакшн",
      ],
      sameAs: [CONTACTS.telegram, CONTACTS.instagram].filter(Boolean),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Astra Agency",
      publisher: { "@id": `${SITE}/#organization` },
      inLanguage: "ru-RU",
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:text-ink-0"
      >
        Перейти к содержимому
      </a>
      <Nav />
      <SectionRail />
      <main>
        <Hero />
        <Trust />
        <About />
        <Services />
        <Work />
        <Sites />
        <Clients />
        <Process />
        <Why />
        <Testimonials />
        <Faq />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
