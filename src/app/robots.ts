import type { MetadataRoute } from "next";

const SITE = "https://astra.agency"; // TODO: replace with the real production domain

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
