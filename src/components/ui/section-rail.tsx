"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "about", n: "01", label: "Подход" },
  { id: "services", n: "02", label: "Услуги" },
  { id: "work", n: "03", label: "Работы" },
  { id: "sites", n: "04", label: "Сайты" },
  { id: "clients", n: "05", label: "Клиенты" },
  { id: "process", n: "06", label: "Процесс" },
  { id: "why", n: "07", label: "Почему" },
  { id: "testimonials", n: "08", label: "Отзывы" },
  { id: "faq", n: "09", label: "FAQ" },
  { id: "contact", n: "10", label: "Контакты" },
];

/**
 * Fixed editorial rail (desktop): section numbers with the active one
 * highlighted via a scroll-spy. Homepage only.
 */
export function SectionRail() {
  const [active, setActive] = useState<string>("about");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <nav
      aria-label="Разделы страницы"
      className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 xl:flex"
    >
      {SECTIONS.map((s) => {
        const on = active === s.id;
        return (
          <a key={s.id} href={`#${s.id}`} className="group flex items-center gap-2.5" aria-current={on ? "true" : undefined}>
            <span
              className={`font-mono text-[0.65rem] transition-all duration-300 ${
                on ? "text-fg opacity-100" : "text-fg-mute opacity-0 group-hover:opacity-100"
              }`}
            >
              {s.label}
            </span>
            <span
              className={`h-px transition-all duration-300 ${
                on ? "w-7 bg-fg" : "w-3.5 bg-line-strong group-hover:w-5"
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
