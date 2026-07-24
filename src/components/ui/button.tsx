"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Magnetic } from "./magnetic";

type Variant = "primary" | "ghost";

const base =
  "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full text-[0.95rem] font-medium tracking-tight transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] select-none will-change-transform";

const styles: Record<Variant, string> = {
  primary:
    "bg-fg text-ink-0 px-7 py-3.5 hover:bg-white hover:-translate-y-0.5 hover:shadow-[0_12px_44px_-10px_rgba(215,219,226,0.6)]",
  ghost:
    "text-fg px-7 py-3.5 border border-line-strong hover:border-fg hover:bg-white/[0.06] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_-12px_rgba(215,219,226,0.45)]",
};

// Sheen colour tuned per variant (light sweep on dark, dark sweep on light)
const sheen: Record<Variant, string> = {
  primary: "via-ink-0/15",
  ghost: "via-white/30",
};

export function Button({
  children,
  href = "#contact",
  variant = "primary",
  className = "",
  magnetic = true,
}: {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  magnetic?: boolean;
}) {
  const inner = (
    <Link href={href} className={`${base} ${styles[variant]} ${className}`}>
      {/* shine sweep on hover */}
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-0 -translate-x-[130%] skew-x-[-16deg] bg-gradient-to-r from-transparent ${sheen[variant]} to-transparent transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[130%]`}
      />
      <span className="relative z-10">{children}</span>
      <svg
        width="15" height="15" viewBox="0 0 24 24" fill="none"
        className="relative z-10 translate-x-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
        aria-hidden="true"
      >
        <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );

  return magnetic ? <Magnetic strength={0.25} className="inline-block">{inner}</Magnetic> : inner;
}
