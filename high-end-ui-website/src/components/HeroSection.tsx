"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  FileCheck2,
  Activity,
  Lock,
  Cpu,
  CheckCircle2,
} from "lucide-react";
import { HERO_METRICS } from "@/lib/content";

interface HeroSectionProps {
  introReady: boolean;
}

const LIVE_SIGNALS = [
  {
    doc: "Master_Facility_Agreement_EU.pdf",
    status: "VERIFIED",
    confidence: "99.96%",
    tag: "Clause 14.2 Cross-Checked • Page 42",
    hash: "0x9f4a...82c1",
    color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
  },
  {
    doc: "Q4_Basel_Liquidity_Disclosure.pdf",
    status: "ANCHORED",
    confidence: "99.91%",
    tag: "482 Exhibits Grounded • Page 118",
    hash: "0x3b7e...14d8",
    color: "text-cyan-300 bg-cyan-400/10 border-cyan-400/30",
  },
  {
    doc: "Counterparty_Indemnity_Addendum.pdf",
    status: "ESCALATED",
    confidence: "98.40%",
    tag: "Cap Threshold Flagged • Page 19",
    hash: "0x7c1d...9a04",
    color: "text-amber-300 bg-amber-400/10 border-amber-400/30",
  },
];

const CONSOLE_TABS = ["Signal Stream", "Clause Graph", "Audit Proof"] as const;

export function HeroSection({ introReady }: HeroSectionProps) {
  const [activeTab, setActiveTab] = useState<(typeof CONSOLE_TABS)[number]>("Signal Stream");
  const [activeRow, setActiveRow] = useState(0);

  useEffect(() => {
    if (!introReady) return;
    const id = window.setInterval(() => {
      setActiveRow((prev) => (prev + 1) % LIVE_SIGNALS.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [introReady]);

  const liquidEase: [number, number, number, number] = [0.19, 1, 0.22, 1];

  return (
    <section
      id="top"
      className="relative z-10 pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Content */}
          <div className="lg:col-span-6 xl:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              animate={introReady ? { opacity: 1, x: 0 } : { opacity: 0, x: -32 }}
              transition={{ duration: 0.85, ease: liquidEase }}
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              Autonomous Risk &amp; Contract Intelligence
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
              transition={{ duration: 0.9, delay: 0.08, ease: liquidEase }}
              className="mt-6 text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
            >
              Where human judgment meets{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                verifiable machine velocity.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, x: -24 }}
              animate={introReady ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
              transition={{ duration: 0.9, delay: 0.16, ease: liquidEase }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              AxiomFlow converts dense regulatory filings, cross-border legal
              contracts, and multi-format enterprise PDFs into cryptographically
              grounded intelligence—giving compliance, risk, and executive teams
              decision-grade certainty at scale.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
              transition={{ duration: 0.85, delay: 0.24, ease: liquidEase }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4"
            >
              <a
                href="#cta"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-[0_0_32px_rgba(34,211,238,0.32)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_44px_rgba(34,211,238,0.48)]"
              >
                <span className="relative z-10">Schedule Architecture Demo</span>
                <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />
                <span className="animate-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
              </a>

              <a
                href="#how-it-fits"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/50 hover:bg-white/[0.08] hover:text-white"
              >
                Explore Pipeline Execution
              </a>
            </motion.div>

            {/* Compact Metrics Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.9, delay: 0.32, ease: liquidEase }}
              className="mt-10 grid grid-cols-1 gap-4 border-t border-white/10 pt-7 sm:grid-cols-3"
            >
              {HERO_METRICS.map((metric) => (
                <div key={metric.label} className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {metric.value}
                  </span>
                  <span className="mt-1 text-xs sm:text-sm text-slate-400">
                    {metric.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Upgraded Multi-Layered Intelligence Command Console */}
          <motion.div
            initial={{ opacity: 0, x: 56, scale: 0.96 }}
            animate={
              introReady
                ? { opacity: 1, x: 0, scale: 1 }
                : { opacity: 0, x: 56, scale: 0.96 }
            }
            transition={{ duration: 1.0, delay: 0.18, ease: liquidEase }}
            className="relative lg:col-span-6 xl:col-span-5"
          >
            {/* Ambient Backplate Aura */}
            <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-cyan-500/15 via-indigo-500/12 to-violet-500/15 blur-2xl" />

            {/* Floating Depth Chip Top-Right */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:flex absolute -top-4 -right-2 z-20 items-center gap-2 rounded-xl border border-cyan-400/35 bg-[#080E1D]/95 px-3 py-2 text-[11px] font-mono text-cyan-200 shadow-[0_12px_32px_rgba(0,0,0,0.6)] backdrop-blur-md"
            >
              <Cpu className="h-3.5 w-3.5 text-cyan-300" />
              <span>Throughput: 14,200 pgs/min</span>
            </motion.div>

            <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#090E1B]/95 p-4 sm:p-6 shadow-[0_24px_70px_rgba(0,0,0,0.68)]">
              {/* Top Specular Edge */}
              <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent" />

              {/* Console Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-widest text-slate-100">
                    AxiomCore Engine
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[10px] font-mono text-cyan-300">
                  <Lock className="h-3 w-3" />
                  ZERO-TRUST VPC
                </span>
              </div>

              {/* Interactive Console Mode Switcher */}
              <div className="mt-4 flex items-center gap-1.5 rounded-xl border border-white/[0.07] bg-black/30 p-1">
                {CONSOLE_TABS.map((tab) => {
                  const isSelected = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`relative flex-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                        isSelected
                          ? "text-slate-950"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="hero-console-tab"
                          transition={{ type: "spring", stiffness: 260, damping: 24 }}
                          className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-300 to-sky-400"
                        />
                      )}
                      <span className="relative z-10">{tab}</span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Verification Telemetry Bar */}
              <div className="mt-4 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-medium text-slate-300">
                    Deterministic Citation Confidence
                  </span>
                  <span className="font-mono font-bold text-cyan-300">
                    99.94%
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={introReady ? { width: "96%" } : { width: "0%" }}
                    transition={{ duration: 1.4, delay: 0.4, ease: liquidEase }}
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400"
                  />
                </div>
                {/* Animated SVG Signal Waveform */}
                <svg
                  viewBox="0 0 320 34"
                  className="mt-3 h-7 w-full overflow-visible"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M0 18 Q 22 4, 44 18 T 88 18 T 132 10 T 176 22 T 220 14 T 264 20 T 320 12"
                    fill="none"
                    stroke="url(#waveGrad)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    initial={{ pathLength: 0.2, opacity: 0.5 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 2.4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                  />
                  <defs>
                    <linearGradient id="waveGrad" x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#22D3EE" stopOpacity="0.2" />
                      <stop offset="0.5" stopColor="#22D3EE" />
                      <stop offset="1" stopColor="#818CF8" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Dynamic Tab Body */}
              {activeTab === "Signal Stream" && (
                <div className="mt-4 space-y-2.5">
                  {LIVE_SIGNALS.map((sig, idx) => {
                    const isFocused = activeRow === idx;
                    return (
                      <div
                        key={sig.doc}
                        onMouseEnter={() => setActiveRow(idx)}
                        className={`rounded-xl border p-3 transition-all duration-300 ${
                          isFocused
                            ? "border-cyan-400/50 bg-cyan-500/[0.08] shadow-[0_0_24px_rgba(34,211,238,0.12)]"
                            : "border-white/[0.07] bg-white/[0.025]"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <FileCheck2
                              className={`h-4 w-4 shrink-0 ${
                                isFocused ? "text-cyan-300" : "text-slate-400"
                              }`}
                            />
                            <span className="truncate font-mono text-xs text-slate-200">
                              {sig.doc}
                            </span>
                          </div>
                          <span
                            className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-wider ${sig.color}`}
                          >
                            {sig.status}
                          </span>
                        </div>
                        <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                          <span className="truncate">{sig.tag}</span>
                          <span className="font-mono text-slate-200 shrink-0 ml-2">
                            {sig.confidence}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === "Clause Graph" && (
                <div className="mt-4 space-y-2.5">
                  {[
                    { node: "Change-of-Control Covenant", links: "18 Cross-Refs", state: "Matched" },
                    { node: "Indemnity Liability Ceiling", links: "Threshold < $25M", state: "Escalated" },
                    { node: "EU DORA Operational Resilience", links: "12 Sub-Clauses", state: "Verified" },
                  ].map((item) => (
                    <div
                      key={item.node}
                      className="flex items-center justify-between gap-2 rounded-xl border border-indigo-400/25 bg-indigo-500/[0.07] p-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-white">
                          {item.node}
                        </p>
                        <p className="text-[11px] text-slate-400">{item.links}</p>
                      </div>
                      <span className="shrink-0 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 text-[10px] font-mono text-cyan-200">
                        {item.state}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "Audit Proof" && (
                <div className="mt-4 space-y-2.5">
                  {LIVE_SIGNALS.map((sig) => (
                    <div
                      key={sig.hash}
                      className="flex items-center justify-between gap-2 rounded-xl border border-emerald-400/20 bg-emerald-500/[0.05] p-3"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                        <span className="truncate font-mono text-xs text-slate-200">
                          {sig.hash}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-emerald-300 shrink-0">
                        IMMUTABLE SEAL
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Bottom provenance bar */}
              <div className="mt-4 flex items-center justify-between rounded-xl border border-indigo-400/20 bg-gradient-to-r from-indigo-500/10 via-cyan-500/10 to-transparent px-3.5 py-3">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <ShieldCheck className="h-4 w-4 text-cyan-300 shrink-0" />
                  <span>SHA-256 Clause Lineage Active</span>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-mono text-cyan-300">
                  <Activity className="h-3.5 w-3.5" />
                  <span>12.4ms</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
