/* ============================================================
   Аналитика: Google Analytics 4, Яндекс.Метрика, Meta Pixel.

   Идентификаторы берутся из переменных окружения. Если ID нет —
   соответствующий счётчик не подключается и ни один сторонний
   скрипт не загружается.

   ВАЖНО: NEXT_PUBLIC_* вшиваются в бандл на этапе `next build`,
   а не читаются при запуске. В Docker их нужно передавать
   build-аргументами (см. Dockerfile и compose.yaml), иначе
   переменные на сервере не подхватятся.
   ============================================================ */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    ym?: (...args: unknown[]) => void;
    fbq?: ((...args: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void };
  }
}

// Обращаться нужно к process.env.X напрямую — только так Next вшивает значение.
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";
export const YM_ID = process.env.NEXT_PUBLIC_YM_ID || "";
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";

// Google Ads: идентификатор вида AW-123456789 и метка конверсии.
// Берутся в Google Ads: Цели -> Конверсии -> действие -> «Установить тег
// самостоятельно». В сниппете там строка
//   gtag('event','conversion',{'send_to':'AW-123456789/AbC-D1efGh2i'})
// — до слэша идентификатор, после слэша метка.
export const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "";
export const ADS_LEAD_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL || "";

export const hasAnalytics = Boolean(GA_ID || YM_ID || META_PIXEL_ID || ADS_ID);

/** Просмотр страницы при клиентской навигации (первый показ считают сами счётчики). */
export function trackPageView(url: string) {
  if (typeof window === "undefined") return;
  if (GA_ID) window.gtag?.("event", "page_view", { page_path: url });
  if (YM_ID) window.ym?.(Number(YM_ID), "hit", url);
  if (META_PIXEL_ID) window.fbq?.("track", "PageView");
}

/** Отправленная заявка — главная конверсия сайта. */
export function trackLead() {
  if (typeof window === "undefined") return;
  if (GA_ID) window.gtag?.("event", "generate_lead", { form: "contact" });
  if (YM_ID) window.ym?.(Number(YM_ID), "reachGoal", "lead");
  if (META_PIXEL_ID) window.fbq?.("track", "Lead");
  // Отдельное событие для Google Ads: по нему кампании учатся приводить
  // заявки, а не клики. Без метки отправлять бесполезно — Ads не поймёт,
  // к какому действию-конверсии относить.
  if (ADS_ID && ADS_LEAD_LABEL) {
    window.gtag?.("event", "conversion", { send_to: `${ADS_ID}/${ADS_LEAD_LABEL}` });
  }
}

/** Клик по мессенджеру или почте — второй по важности сигнал. */
export function trackContactClick(channel: "telegram" | "whatsapp" | "email") {
  if (typeof window === "undefined") return;
  if (GA_ID) window.gtag?.("event", "contact_click", { channel });
  if (YM_ID) window.ym?.(Number(YM_ID), "reachGoal", `contact_${channel}`);
  if (META_PIXEL_ID) window.fbq?.("track", "Contact", { channel });
}
