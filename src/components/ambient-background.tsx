/**
 * Site-wide ambient backdrop — soft silver light pools slowly drifting
 * behind all content. Purely decorative, fixed, non-interactive.
 * Freezes under prefers-reduced-motion (handled globally in globals.css).
 */
export function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="ambient-orb ambient-a ambient-core"
        style={{
          width: "48vw",
          height: "48vw",
          top: "-14vh",
          left: "-10vw",
          background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.06), transparent 62%)",
        }}
      />
      <div
        className="ambient-orb ambient-b"
        style={{
          width: "42vw",
          height: "42vw",
          bottom: "-16vh",
          right: "-10vw",
          background: "radial-gradient(circle at 50% 50%, rgba(215,219,226,0.055), transparent 62%)",
        }}
      />
      <div
        className="ambient-orb ambient-a"
        style={{
          width: "30vw",
          height: "30vw",
          top: "40%",
          left: "55%",
          animationDelay: "-12s",
          background: "radial-gradient(circle at 50% 50%, rgba(180,145,255,0.035), transparent 60%)",
        }}
      />
    </div>
  );
}
