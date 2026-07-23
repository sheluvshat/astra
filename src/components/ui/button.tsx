"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Magnetic } from "./magnetic";

type Variant = "primary" | "ghost";

const base =
  "group relative inline-flex items-center justify-center gap-2.5 rounded-full text-[0.95rem] font-medium tracking-tight transition-colors duration-300 select-none";

const styles: Record<Variant, string> = {
  primary:
    "bg-fg text-ink-0 px-7 py-3.5 hover:bg-white",
  ghost:
    "text-fg px-7 py-3.5 border border-line-strong hover:border-fg/60 hover:bg-white/[0.03]",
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
      <span>{children}</span>
      <svg
        width="15" height="15" viewBox="0 0 24 24" fill="none"
        className="translate-x-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
        aria-hidden="true"
      >
        <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );

  return magnetic ? <Magnetic strength={0.25} className="inline-block">{inner}</Magnetic> : inner;
}
