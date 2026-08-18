import type { Metadata } from "next";
import { Manrope, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";
import { AmbientBackground } from "@/components/ambient-background";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { MobileCTA } from "@/components/ui/mobile-cta";
import { Analytics } from "@/components/analytics";

const display = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const sans = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
  display: "swap",
});

const SITE_URL = "https://astra.kg"; // TODO: replace with real production domain

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Astra Agency — digital growth partner для вашего бизнеса",
    template: "%s — Astra Agency",
  },
  description:
    "Digital-агентство в Бишкеке: стратегия, брендинг, разработка сайтов, контент и реклама в одной команде. Упаковываем и развиваем бизнес под ключ.",
  keywords: [
    "digital агентство", "разработка сайтов", "брендинг", "маркетинг",
    "AI автоматизация", "продакшн", "SMM", "Astra Agency",
  ],
  authors: [{ name: "Astra Agency" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: SITE_URL,
    siteName: "Astra Agency",
    title: "Astra Agency — digital growth partner",
    description:
      "Одна команда для всей digital-системы вашего бизнеса: стратегия, бренд, сайт, контент, маркетинг, рост.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Astra Agency — digital growth partner",
    description: "Одна команда для всей digital-системы вашего бизнеса.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ru"
      className={`${display.variable} ${sans.variable} ${mono.variable} antialiased`}
    >
      <body className="bg-ink-0 text-fg min-h-dvh">
        <ScrollProgress />
        <AmbientBackground />
        <SmoothScroll>{children}</SmoothScroll>
        <MobileCTA />
        <Analytics />
      </body>
    </html>
  );
}
