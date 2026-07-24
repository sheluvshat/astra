"use client";

import { useEffect, useRef } from "react";

/**
 * Interactive constellation — light points drifting on a coordinate field,
 * linked by hairlines, reacting to the cursor. Monochrome, brand-aligned.
 * Pauses off-screen / on hidden tab; renders a single static frame for
 * reduced-motion users.
 */
export function Constellation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0, raf = 0, running = false;
    const mouse = { x: -9999, y: -9999 };

    type P = { x: number; y: number; vx: number; vy: number; r: number };
    let points: P[] = [];

    function build() {
      const count = Math.min(150, Math.floor((W * H) / (dpr * dpr) / 9000));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.14 * dpr,
        vy: (Math.random() - 0.5) * 0.14 * dpr,
        r: (Math.random() * 1.4 + 0.7) * dpr,
      }));
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas!.getBoundingClientRect();
      W = canvas!.width = Math.floor(rect.width * dpr);
      H = canvas!.height = Math.floor(rect.height * dpr);
      build();
    }

    function frame() {
      ctx!.clearRect(0, 0, W, H);
      const link = 165 * dpr;

      for (const p of points) {
        if (!reduced) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > W) p.vx *= -1;
          if (p.y < 0 || p.y > H) p.vy *= -1;
        }
      }

      // links between points
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const a = points[i], b = points[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < link) {
            const alpha = (1 - d / link) * 0.32;
            ctx!.strokeStyle = `rgba(219,223,230,${alpha})`;
            ctx!.lineWidth = 1.2 * dpr;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
      }

      // links + glow near cursor
      for (const p of points) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const d = Math.hypot(dx, dy);
        const near = d < 170 * dpr;
        ctx!.beginPath();
        ctx!.fillStyle = near ? "rgba(245,246,248,0.98)" : "rgba(222,226,233,0.75)";
        ctx!.arc(p.x, p.y, near ? p.r * 1.6 : p.r, 0, Math.PI * 2);
        ctx!.fill();
        if (near) {
          const alpha = (1 - d / (170 * dpr)) * 0.5;
          ctx!.strokeStyle = `rgba(245,246,248,${alpha})`;
          ctx!.lineWidth = 1;
          ctx!.beginPath();
          ctx!.moveTo(p.x, p.y);
          ctx!.lineTo(mouse.x, mouse.y);
          ctx!.stroke();
        }
      }

      if (!reduced && running) raf = requestAnimationFrame(frame);
    }

    function start() { if (!running && !reduced) { running = true; raf = requestAnimationFrame(frame); } }
    function stop() { running = false; cancelAnimationFrame(raf); }

    function onMove(e: MouseEvent) {
      const rect = canvas!.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) * dpr;
      mouse.y = (e.clientY - rect.top) * dpr;
    }
    function onLeave() { mouse.x = -9999; mouse.y = -9999; }

    resize();
    frame(); // paint one frame immediately (also the static frame for reduced motion)
    start();

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { threshold: 0 });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseout", onLeave);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stop();
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseout", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />;
}
