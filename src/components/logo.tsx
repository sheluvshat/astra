/**
 * Astra mark — abstract "A" (blade + 4-point star + facet), rendered in a
 * brushed-silver gradient. Recreated as scalable SVG from the brand logo.
 */
export function Logo({ className = "", withWordmark = true }: { className?: string; withWordmark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 120 120" className="h-6 w-6" aria-hidden="true">
        <defs>
          <linearGradient id="astra-chrome" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.34" stopColor="#d9dde5" />
            <stop offset="0.54" stopColor="#a5abb8" />
            <stop offset="0.76" stopColor="#eef1f6" />
            <stop offset="1" stopColor="#bbc1cc" />
          </linearGradient>
        </defs>
        <polygon points="46,10 62,10 30,110 14,110" fill="url(#astra-chrome)" />
        <path d="M82,20 86,38 104,42 86,46 82,64 78,46 60,42 78,38 Z" fill="url(#astra-chrome)" />
        <polygon points="74,108 92,74 96,108" fill="url(#astra-chrome)" />
      </svg>
      {withWordmark && (
        <span className="font-display text-[1.02rem] font-semibold tracking-tight text-fg">
          Astra<span className="text-fg-mute font-medium"> Agency</span>
        </span>
      )}
    </span>
  );
}
