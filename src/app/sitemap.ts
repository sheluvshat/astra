import type { MetadataRoute } from "next";
import { CASES } from "@/lib/content";
import { SERVICE_PAGES } from "@/lib/services-pages";

const SITE = "https://astra.kg"; // TODO: replace with the real production domain

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE}/services`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 },
    ...SERVICE_PAGES.map((p) => ({
      url: `${SITE}/services/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...CASES.map((c) => ({
      url: `${SITE}/work/${c.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
