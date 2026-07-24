"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

/**
 * Sticky bottom CTA on mobile. Hides as the page bottom (form/footer) comes
 * into view so it never covers the contact section.
 */
export function MobileCTA() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const update = () => {
      const nearBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 260;
      setHidden(nearBottom);
    };
    const raf = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink-0/85 p-3 backdrop-blur-lg transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
        hidden ? "translate-y-full" : "translate-y-0"
      }`}
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <Link
        href="/#contact"
        className="flex items-center justify-center rounded-full bg-fg px-6 py-3.5 text-sm font-medium text-ink-0"
      >
        Обсудить проект
      </Link>
    </div>
  );
}
