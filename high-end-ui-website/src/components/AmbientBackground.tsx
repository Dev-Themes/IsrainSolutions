"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  baseVx: number;
  baseVy: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  hue: "cyan" | "indigo" | "slate";
  phase: number;
}

interface FloatingLine {
  x: number;
  y: number;
  length: number;
  angle: number;
  speed: number;
  opacity: number;
  thickness: number;
  color: string;
}

interface PdfShard {
  id: number;
  leftPct: number;
  delay: number;
  duration: number;
  scale: number;
  driftX: number;
  rotateStart: number;
  rotateEnd: number;
  opacity: number;
}

const PDF_SHARDS: PdfShard[] = [
  { id: 1, leftPct: 6, delay: 0, duration: 24, scale: 0.85, driftX: 28, rotateStart: -8, rotateEnd: 10, opacity: 0.22 },
  { id: 2, leftPct: 16, delay: 5, duration: 29, scale: 0.65, driftX: -22, rotateStart: 6, rotateEnd: -12, opacity: 0.16 },
  { id: 3, leftPct: 28, delay: 2, duration: 26, scale: 0.92, driftX: 34, rotateStart: -4, rotateEnd: 14, opacity: 0.2 },
  { id: 4, leftPct: 44, delay: 9, duration: 31, scale: 0.72, driftX: -30, rotateStart: 10, rotateEnd: -8, opacity: 0.14 },
  { id: 5, leftPct: 60, delay: 3, duration: 25, scale: 0.88, driftX: 24, rotateStart: -11, rotateEnd: 7, opacity: 0.2 },
  { id: 6, leftPct: 75, delay: 11, duration: 28, scale: 0.68, driftX: -26, rotateStart: 5, rotateEnd: -15, opacity: 0.17 },
  { id: 7, leftPct: 87, delay: 1, duration: 23, scale: 0.95, driftX: -18, rotateStart: -6, rotateEnd: 11, opacity: 0.21 },
  { id: 8, leftPct: 93, delay: 7, duration: 30, scale: 0.74, driftX: 20, rotateStart: 8, rotateEnd: -9, opacity: 0.15 },
];

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = 1;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      radius: width < 640 ? 105 : 165,
    };

    const setCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = 1;
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      pointer.radius = width < 640 ? 105 : 165;
    };

    setCanvasSize();

    // Lean particle budget for locked 60/120fps across all devices
    const particleCount = Math.min(
      58,
      Math.max(28, Math.floor((width * height) / 30000))
    );
    const hues: Array<"cyan" | "indigo" | "slate"> = ["cyan", "indigo", "slate"];

    const particles: Particle[] = Array.from({ length: particleCount }, (_, i) => {
      const speedScale = prefersReducedMotion ? 0.1 : 0.42;
      const angle = Math.random() * Math.PI * 2;
      const speed = (0.14 + Math.random() * 0.32) * speedScale;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        baseVx: Math.cos(angle) * speed,
        baseVy: Math.sin(angle) * speed,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 1.2 + Math.random() * 1.8,
        alpha: 0.25 + Math.random() * 0.55,
        hue: hues[i % hues.length],
        phase: Math.random() * Math.PI * 2,
      };
    });

    const lineCount = width < 640 ? 7 : 14;
    const floatingLines: FloatingLine[] = Array.from({ length: lineCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      length: 90 + Math.random() * 200,
      angle: -0.35 + (Math.random() - 0.5) * 0.55,
      speed: (0.15 + Math.random() * 0.35) * (prefersReducedMotion ? 0.1 : 1),
      opacity: 0.05 + Math.random() * 0.09,
      thickness: 0.8 + Math.random() * 0.7,
      color: i % 2 === 0 ? "34, 211, 238" : "129, 140, 248",
    }));

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", setCanvasSize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    let animationFrameId = 0;
    let tick = 0;

    const getColor = (hue: Particle["hue"], alpha: number) => {
      if (hue === "cyan") return `rgba(34, 211, 238, ${alpha})`;
      if (hue === "indigo") return `rgba(129, 140, 248, ${alpha})`;
      return `rgba(226, 232, 240, ${alpha * 0.72})`;
    };

    const render = () => {
      if (document.hidden) {
        animationFrameId = window.requestAnimationFrame(render);
        return;
      }
      tick += 0.012;
      ctx.clearRect(0, 0, width, height);

      // 1. Floating geometric lines
      for (const line of floatingLines) {
        line.x += Math.cos(line.angle) * line.speed;
        line.y += Math.sin(line.angle) * line.speed - 0.08;

        if (line.x - line.length > width) line.x = -line.length;
        if (line.x + line.length < 0) line.x = width + line.length;
        if (line.y < -100) line.y = height + 100;
        if (line.y > height + 100) line.y = -100;

        const x2 = line.x + Math.cos(line.angle) * line.length;
        const y2 = line.y + Math.sin(line.angle) * line.length;

        ctx.beginPath();
        ctx.strokeStyle = `rgba(${line.color}, ${line.opacity})`;
        ctx.lineWidth = line.thickness;
        ctx.moveTo(line.x, line.y);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      // 2. Floating dots with natural cursor repulsion
      const linkDistance = width < 640 ? 95 : 130;
      const linkDistSq = linkDistance * linkDistance;
      const r = pointer.radius;
      const rSq = r * r;

      ctx.lineWidth = 0.65;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const waveX = Math.sin(tick + p.phase) * 0.07;
        const waveY = Math.cos(tick * 0.9 + p.phase) * 0.07;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < rSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = ((r - dist) / r) ** 1.4;
            const nx = dx / dist;
            const ny = dy / dist;
            p.vx += nx * force * 2.1 - ny * force * 0.25;
            p.vy += ny * force * 2.1 + nx * force * 0.25;
          }
        }

        p.vx += (p.baseVx + waveX - p.vx) * 0.05;
        p.vy += (p.baseVy + waveY - p.vy) * 0.05;

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        ctx.beginPath();
        ctx.fillStyle = getColor(p.hue, p.alpha);
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkDistSq) {
            const d = Math.sqrt(d2);
            const lineAlpha = (1 - d / linkDistance) * 0.14;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(148, 163, 184, ${lineAlpha})`;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }

      if (pointer.active) {
        const aura = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          pointer.radius * 0.9
        );
        aura.addColorStop(0, "rgba(34, 211, 238, 0.06)");
        aura.addColorStop(0.55, "rgba(99, 102, 241, 0.025)");
        aura.addColorStop(1, "rgba(5, 7, 13, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, pointer.radius * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", setCanvasSize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Pure CSS radial-gradient atmosphere (zero GPU Gaussian blur filter cost) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 25% 10%, rgba(34, 211, 238, 0.08) 0%, transparent 42%), radial-gradient(circle at 88% 45%, rgba(99, 102, 241, 0.09) 0%, transparent 46%), radial-gradient(circle at 12% 88%, rgba(168, 85, 247, 0.07) 0%, transparent 42%)",
        }}
      />

      {/* Interactive Cursor-Repelling Particle & Floating Line Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Flooding Subtle PDF Document Icons Layer (no backdrop-blur on moving elements) */}
      <div className="absolute inset-0 overflow-hidden">
        {PDF_SHARDS.map((shard) => (
          <div
            key={shard.id}
            style={{
              left: `${shard.leftPct}%`,
              opacity: shard.opacity,
              animationDuration: `${shard.duration}s`,
              animationDelay: `${shard.delay}s`,
              ["--drift-x" as string]: `${shard.driftX}px`,
              ["--rot-start" as string]: `${shard.rotateStart}deg`,
              ["--rot-end" as string]: `${shard.rotateEnd}deg`,
              ["--shard-scale" as string]: `${shard.scale}`,
            }}
            className="pdf-shard-float absolute -bottom-28 will-change-transform"
          >
            <div className="relative h-16 w-12 sm:h-20 sm:w-16 rounded-lg border border-cyan-400/20 bg-[#0B1120]/75 p-2 shadow-[0_0_20px_rgba(34,211,238,0.06)]">
              <div className="absolute right-0 top-0 h-3.5 w-3.5 rounded-bl-md border-b border-l border-cyan-400/25 bg-cyan-400/10" />
              <div className="inline-flex items-center rounded bg-cyan-400/15 px-1.5 py-0.5 text-[8px] font-bold tracking-wider text-cyan-300/90">
                PDF
              </div>
              <div className="mt-2.5 space-y-1.5">
                <div className="h-1 w-full rounded-full bg-slate-400/25" />
                <div className="h-1 w-4/5 rounded-full bg-slate-400/20" />
                <div className="h-1 w-3/5 rounded-full bg-indigo-400/25" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
