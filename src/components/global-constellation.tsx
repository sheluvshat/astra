"use client";

import { useEffect, useRef } from "react";

/**
 * Faint site-wide constellation — a calm, non-interactive star field with
 * hairline links, fixed behind all content. Sparse + low-opacity so it reads
 * as texture, not decoration. Pauses on a hidden tab; static under
 * prefers-reduced-motion.
 */
export function GlobalConstellation() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0, raf = 0, running = false;

    type P = { x: number; y: number; vx: number; vy: number; r: number };
    let points: P[] = [];

    function build() {
      const count = Math.min(120, Math.floor((W * H) / (dpr * dpr) / 15000));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.09 * dpr,
        vy: (Math.random() - 0.5) * 0.09 * dpr,
        r: (Math.random() * 1.2 + 0.6) * dpr,
      }));
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas!.width = Math.floor(window.innerWidth * dpr);
      H = canvas!.height = Math.floor(window.innerHeight * dpr);
      build();
    }

    function frame() {
      ctx!.clearRect(0, 0, W, H);
      const link = 160 * dpr;

      for (const p of points) {
        if (!reduced) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > W) p.vx *= -1;
          if (p.y < 0 || p.y > H) p.vy *= -1;
        }
      }

      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const a = points[i], b = points[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < link) {
            ctx!.strokeStyle = `rgba(219,223,230,${(1 - d / link) * 0.18})`;
            ctx!.lineWidth = dpr;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
      }

      ctx!.fillStyle = "rgba(222,226,233,0.55)";
      for (const p of points) {
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fill();
      }

      if (!reduced && running) raf = requestAnimationFrame(frame);
    }

    function start() { if (!running && !reduced) { running = true; raf = requestAnimationFrame(frame); } }
    function stop() { running = false; cancelAnimationFrame(raf); }
    const onVis = () => (document.hidden ? stop() : start());

    resize();
    frame();
    start();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
