"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  ScanSearch,
  GitMerge,
  Radar,
  Shield,
  ArrowUpRight,
} from "lucide-react";
import {
  CAPABILITY_CARDS,
  WHAT_WE_DO_BULLETS,
  type CapabilityCard,
} from "@/lib/content";

type CardStage = "hidden" | "dropped" | "scanning" | "revealed";

const CARD_ICONS = {
  "sentinel-ingest": ScanSearch,
  "verdict-matrix": GitMerge,
  "pulse-telemetry": Radar,
} as const;

const ACCENT_STYLES = {
  cyan: {
    border: "hover:border-cyan-400/50 border-cyan-400/20",
    glow: "from-cyan-400/20 via-sky-500/10 to-transparent",
    iconBg: "bg-cyan-400/15 border-cyan-400/35 text-cyan-300",
    tag: "border-cyan-400/25 bg-cyan-400/10 text-cyan-200",
    scanBeam:
      "from-transparent via-cyan-300 to-transparent shadow-[0_0_24px_rgba(34,211,238,0.95)]",
  },
  indigo: {
    border: "hover:border-indigo-400/50 border-indigo-400/20",
    glow: "from-indigo-400/20 via-blue-500/10 to-transparent",
    iconBg: "bg-indigo-400/15 border-indigo-400/35 text-indigo-300",
    tag: "border-indigo-400/25 bg-indigo-400/10 text-indigo-200",
    scanBeam:
      "from-transparent via-indigo-300 to-transparent shadow-[0_0_24px_rgba(129,140,248,0.95)]",
  },
  violet: {
    border: "hover:border-violet-400/50 border-violet-400/20",
    glow: "from-violet-400/20 via-fuchsia-500/10 to-transparent",
    iconBg: "bg-violet-400/15 border-violet-400/35 text-violet-300",
    tag: "border-violet-400/25 bg-violet-400/10 text-violet-200",
    scanBeam:
      "from-transparent via-violet-300 to-transparent shadow-[0_0_24px_rgba(192,132,252,0.95)]",
  },
};

function CapabilityScanCard({
  card,
  idx,
  isDesktop,
  gridInView,
}: {
  card: CapabilityCard;
  idx: number;
  isDesktop: boolean;
  gridInView: boolean;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const cardInView = useInView(cardRef, { once: true, amount: 0.42 });
  const [stage, setStage] = useState<CardStage>("hidden");
  const hasTriggeredRef = useRef(false);

  const shouldTrigger = isDesktop ? gridInView : cardInView;

  useEffect(() => {
    if (!shouldTrigger || hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setStage("revealed");
      return;
    }

    // Desktop staggers across the 3-card row; Mobile triggers immediately as each card enters view
    const dropDelay = isDesktop ? 120 + idx * 180 : 80;
    const scanDelay = isDesktop ? 820 + idx * 440 : 620;
    const revealDelay = scanDelay + 640;

    const t1 = window.setTimeout(() => setStage("dropped"), dropDelay);
    const t2 = window.setTimeout(() => setStage("scanning"), scanDelay);
    const t3 = window.setTimeout(() => setStage("revealed"), revealDelay);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [shouldTrigger, isDesktop, idx]);

  const Icon = CARD_ICONS[card.id as keyof typeof CARD_ICONS] ?? Shield;
  const accent = ACCENT_STYLES[card.accent];
  const isDropped = stage !== "hidden";
  const isScanning = stage === "scanning";
  const isRevealed = stage === "revealed";

  return (
    <div
      ref={cardRef}
      className="perspective-1200 relative min-h-[340px] sm:min-h-[365px]"
    >
      {/* Drop & Flip Entrance Wrapper */}
      <motion.div
        initial={{ y: -96, opacity: 0, rotateX: 46 }}
        animate={
          isDropped
            ? { y: 0, opacity: 1, rotateX: 0 }
            : { y: -96, opacity: 0, rotateX: 46 }
        }
        transition={{
          duration: 0.78,
          ease: [0.19, 1, 0.22, 1],
        }}
        className="h-full w-full"
      >
        {/* 3D Y-Axis Flip Container */}
        <motion.div
          initial={{ rotateY: 0 }}
          animate={{ rotateY: isRevealed ? 180 : 0 }}
          transition={{
            duration: 0.82,
            ease: [0.19, 1, 0.22, 1],
          }}
          className="preserve-3d relative h-full w-full min-h-[340px] sm:min-h-[365px]"
        >
          {/* BACK FACE (Sealed Encrypted Card + Thin Laser Scan Line) */}
          <div className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#090D18]/95 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(34,211,238,0.35) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
            />

            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-xs tracking-widest text-cyan-300/80">
                {card.code}
              </span>
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 text-[10px] font-mono text-cyan-200">
                {isScanning ? "SCANNING..." : "INITIALIZING"}
              </span>
            </div>

            <div className="relative z-10 flex flex-col items-center justify-center text-center my-auto">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/35 bg-cyan-500/10 shadow-[0_0_32px_rgba(34,211,238,0.25)]">
                <Icon className="h-8 w-8 text-cyan-300" />
              </div>
              <p className="mt-4 font-mono text-sm font-semibold tracking-wide text-slate-200">
                {card.title}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Verifying cryptographic module integrity
              </p>
            </div>

            <div className="relative z-10 h-1 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: "12%" }}
                animate={{ width: isScanning ? "100%" : "28%" }}
                transition={{ duration: 0.58, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500"
              />
            </div>

            {/* Thin Laser Scan Line */}
            {isScanning && (
              <motion.div
                initial={{ top: "-6%" }}
                animate={{ top: "106%" }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-x-0 z-30"
              >
                <div
                  className={`h-[2px] w-full bg-gradient-to-r ${accent.scanBeam}`}
                />
                <div className="h-10 w-full bg-gradient-to-b from-cyan-400/20 to-transparent" />
              </motion.div>
            )}
          </div>

          {/* FRONT FACE (Revealed Content after Scan + Flip) */}
          <div
            style={{ transform: "rotateY(180deg)" }}
            className={`backface-hidden group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border bg-[#0B101D]/95 p-6 sm:p-7 transition-all duration-300 ${accent.border} shadow-[0_20px_50px_rgba(0,0,0,0.5)]`}
          >
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent.glow} opacity-40 transition-opacity duration-300 group-hover:opacity-80`}
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border ${accent.iconBg}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <span className="font-mono text-xs text-slate-400">
                  {card.code}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold text-white">
                {card.title}
              </h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-cyan-300/85">
                {card.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {card.description}
              </p>
            </div>

            <div className="relative z-10 mt-6 pt-4 border-t border-white/[0.08]">
              <div className="flex flex-wrap gap-1.5">
                {card.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${accent.tag}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href="#how-it-fits"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-slate-200 transition-colors group-hover:text-cyan-300"
              >
                See in workflow
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export function WhatWeDoSection() {
  const cardsGridRef = useRef<HTMLDivElement | null>(null);
  const gridInView = useInView(cardsGridRef, { once: true, amount: 0.2 });
  const [hoveredBullet, setHoveredBullet] = useState<number | null>(null);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section
      id="what-we-do"
      className="relative z-10 py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Numbered Bulletins coming from left */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 will-change-transform"
          >
            <span className="inline-flex items-center rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-indigo-300">
              What We Do
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Complex records,{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                distilled into verified truth.
              </span>
            </h2>
          </motion.div>

          <div className="lg:col-span-6 space-y-3">
            {WHAT_WE_DO_BULLETS.map((bullet, idx) => {
              const isHovered = hoveredBullet === idx;
              return (
                <motion.div
                  key={bullet.number}
                  initial={{ opacity: 0, x: -36 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.14 }}
                  transition={{
                    duration: 0.64,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => setHoveredBullet(idx)}
                  onMouseLeave={() => setHoveredBullet(null)}
                  className={`flex items-start gap-4 rounded-xl border p-3.5 sm:p-4 transition-[border-color,background-color] duration-300 will-change-transform ${
                    isHovered
                      ? "border-cyan-400/40 bg-slate-900/80"
                      : "border-white/[0.07] bg-[#0B101D]/55"
                  }`}
                >
                  <span
                    className={`font-mono text-lg sm:text-xl transition-all duration-300 ${
                      isHovered
                        ? "font-black text-cyan-300 scale-110"
                        : "font-light text-slate-500"
                    }`}
                  >
                    {bullet.number}
                  </span>
                  <p
                    className={`text-sm leading-relaxed transition-colors ${
                      idx === 2
                        ? "italic text-cyan-200/90 font-medium"
                        : "text-slate-300"
                    }`}
                  >
                    {bullet.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Modular Stack Subheader (No Replay Button) */}
        <div className="mt-14">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-400">
            Modular Intelligence Stack
          </p>
        </div>

        {/* 3 Cards: Drop-Flip -> Thin Laser Scan -> Flip & Reveal Content */}
        <div
          ref={cardsGridRef}
          className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {CAPABILITY_CARDS.map((card, idx) => (
            <CapabilityScanCard
              key={card.id}
              card={card}
              idx={idx}
              isDesktop={isDesktop}
              gridInView={gridInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
