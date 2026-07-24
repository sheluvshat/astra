import Link from "next/link";
import { Logo } from "@/components/logo";

export default function NotFound() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <div className="u-grid-bg pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative">
        <Logo />
        <p className="mt-12 font-mono text-xs uppercase tracking-[0.25em] text-fg-mute">Error 404</p>
        <h1 className="mt-5 text-[length:var(--text-h2)] font-semibold leading-[1.02] tracking-[-0.03em]">
          Страница потерялась<br />в космосе.
        </h1>
        <p className="mx-auto mt-5 max-w-sm text-fg-dim">
          Такой страницы нет или она переехала. Вернёмся на главную?
        </p>
        <Link
          href="/"
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-fg px-7 py-3.5 text-sm font-medium text-ink-0 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_12px_40px_-12px_rgba(215,219,226,0.5)]"
        >
          На главную
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </main>
  );
}
