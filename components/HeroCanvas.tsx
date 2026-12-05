"use client";

import { useEffect, useRef } from "react";

/**
 * Quiet background for the hero: records drift along lanes toward a
 * checkpoint, where most pass and a few are held for review. A small
 * visual nod to reconciliation with a human in the loop.
 */
export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    const LANES = 14;

    type P = { lane: number; x: number; speed: number; held: boolean; size: number };
    let parts: P[] = [];

    const spawn = (anywhere: boolean): P => ({
      lane: Math.floor(Math.random() * LANES),
      x: anywhere ? Math.random() * w : -20,
      speed: 0.25 + Math.random() * 0.55,
      held: Math.random() < 0.22,
      size: 1 + Math.random() * 1.4,
    });

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      parts = Array.from({ length: Math.round(w / 14) }, () => spawn(true));
    };

    const laneY = (i: number) => h * 0.12 + (i / (LANES - 1)) * h * 0.76;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const gate = w * 0.68;

      for (let i = 0; i < LANES; i++) {
        const y = laneY(i);
        const g = ctx.createLinearGradient(0, 0, w, 0);
        g.addColorStop(0, "rgba(255,255,255,0)");
        g.addColorStop(0.5, "rgba(255,255,255,0.05)");
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = g;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const gg = ctx.createLinearGradient(0, 0, 0, h);
      gg.addColorStop(0, "rgba(125,196,255,0)");
      gg.addColorStop(0.5, "rgba(125,196,255,0.22)");
      gg.addColorStop(1, "rgba(125,196,255,0)");
      ctx.fillStyle = gg;
      ctx.fillRect(gate, 0, 1, h);

      for (const p of parts) {
        const y = laneY(p.lane);
        if (p.held && p.x >= gate - 6) {
          p.x = gate - 6;
        } else {
          p.x += p.speed;
        }
        const past = p.x > gate;
        const alpha = Math.min(1, p.x / 120) * (past ? 0.75 : 0.5);
        ctx.fillStyle = p.held && p.x >= gate - 6 ? `rgba(245,190,110,0.75)` : past ? `rgba(125,196,255,${alpha})` : `rgba(255,255,255,${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Held records are released after a while, as if a reviewer approved them.
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        if (p.held && p.x >= gate - 6 && Math.random() < 0.004) p.held = false;
        if (p.x > w + 20) parts[i] = spawn(false);
      }

      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />;
}
