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
  // Title собран под то, как люди реально ищут: услуга + город.
  // «Digital growth partner» — позиционирование, а не поисковый запрос,
  // поэтому в заголовке ему не место; оно осталось на самой странице.
  title: {
    default: "Digital-агентство в Бишкеке: сайты, SMM, реклама — Astra",
    template: "%s — Astra Agency",
  },
  description:
    "Astra Agency — digital-агентство в Бишкеке. Разработка сайтов, SMM, таргетированная реклама, брендинг и видеопродакшн в одной команде. Обсудим задачу бесплатно.",
  keywords: [
    "digital агентство Бишкек", "разработка сайтов Бишкек", "создание сайтов Кыргызстан",
    "SMM агентство Бишкек", "таргетированная реклама Бишкек", "таргетолог Бишкек",
    "продвижение в инстаграм Бишкек", "брендинг Бишкек", "видеопродакшн Бишкек",
    "рекламное агентство Бишкек", "Astra Agency",
  ],
  authors: [{ name: "Astra Agency" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: SITE_URL,
    siteName: "Astra Agency",
    title: "Astra Agency — digital-агентство в Бишкеке",
    description:
      "Сайты, SMM, таргетированная реклама, брендинг и видеопродакшн. Одна команда вместо десяти подрядчиков.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Astra Agency — digital-агентство в Бишкеке",
    description: "Сайты, SMM, реклама и брендинг в одной команде.",
  },
  // Подтверждение прав в Search Console и Вебмастере. Без него нельзя
  // отправить карту сайта и увидеть, по каким запросам приходят люди.
  // Коды берутся из панелей и кладутся в .env как обычные переменные.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || undefined,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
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
