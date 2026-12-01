"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Play } from "lucide-react";
import { WORKFLOW_PROCESSES } from "@/lib/content";

type ExecPhase =
  | { kind: "card"; cardIdx: number; subIdx: number }
  | { kind: "transit"; fromCard: number };

export function WorkflowSection() {
  const [execState, setExecState] = useState<ExecPhase>({
    kind: "card",
    cardIdx: 0,
    subIdx: 0,
  });

  // Continuous uninterrupted natural workflow loop starting from stage 0 on every reload
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setExecState((prev) => {
        if (prev.kind === "card") {
          const totalSubs = WORKFLOW_PROCESSES[prev.cardIdx].subSteps.length;
          if (prev.subIdx < totalSubs - 1) {
            return {
              kind: "card",
              cardIdx: prev.cardIdx,
              subIdx: prev.subIdx + 1,
            };
          }
          // Finished all sub-steps in this card -> dispatch dot across link
          if (prev.cardIdx < WORKFLOW_PROCESSES.length - 1) {
            return { kind: "transit", fromCard: prev.cardIdx };
          }
          // Completed last process -> loop cleanly back to first process
          return { kind: "card", cardIdx: 0, subIdx: 0 };
        }

        // Transit dot finished -> activate next process card
        return { kind: "card", cardIdx: prev.fromCard + 1, subIdx: 0 };
      });
    }, 960);

    return () => window.clearInterval(timer);
  }, []);

  const activeCardIdx = execState.kind === "card" ? execState.cardIdx : -1;
  const activeSubIdx = execState.kind === "card" ? execState.subIdx : -1;

  return (
    <section
      id="how-it-fits"
      className="relative z-10 py-20 sm:py-28 border-t border-white/[0.06] bg-gradient-to-b from-[#060913]/80 via-[#080C1B]/90 to-[#05070D]/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header enters from top */}
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.19, 1, 0.22, 1] }}
          className="text-center max-w-4xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300">
            <Play className="h-3 w-3 fill-cyan-300 text-cyan-300" />
            How It Fits Together
          </span>

          <h2 className="mt-5 text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Sentinel Ingest{" "}
            <span className="text-cyan-400">→</span> Verdict Matrix{" "}
            <span className="text-indigo-400">→</span> Pulse Telemetry.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-400 max-w-2xl mx-auto">
            Watch the live execution pipeline: each module sequentially
            validates every sub-stage before dispatching verified payloads along
            the link to the next node.
          </p>
        </motion.div>

        {/* Sequential Left-to-Right Connected Workflow (never disrupted by hover) */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[1fr_76px_1fr_76px_1fr] lg:gap-0">
          {WORKFLOW_PROCESSES.map((proc, cardIdx) => {
            const isCardActive = activeCardIdx === cardIdx;
            const isTransitFromHere =
              execState.kind === "transit" && execState.fromCard === cardIdx;
            const isCompletedCard =
              (execState.kind === "card" && execState.cardIdx > cardIdx) ||
              (execState.kind === "transit" && execState.fromCard >= cardIdx);

            return (
              <React.Fragment key={proc.id}>
                {/* Process Card */}
                <motion.div
                  initial={{
                    opacity: 0,
                    x: cardIdx === 0 ? -32 : cardIdx === 2 ? 32 : 0,
                    y: cardIdx === 1 ? 24 : 0,
                  }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.14 }}
                  transition={{
                    duration: 0.68,
                    delay: cardIdx * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative flex flex-col justify-between rounded-2xl border p-5 sm:p-6 transition-[border-color,background-color,box-shadow] duration-500 will-change-transform ${
                    isCardActive
                      ? "border-cyan-400/70 bg-[#0F172A]/95 shadow-[0_0_40px_rgba(34,211,238,0.2)] ring-1 ring-cyan-400/35"
                      : isCompletedCard
                      ? "border-indigo-400/35 bg-[#0C1222]/85"
                      : "border-white/[0.08] bg-[#090E1A]/85"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-bold transition-colors duration-500 ${
                          isCardActive
                            ? "bg-cyan-400 text-slate-950 shadow-[0_0_18px_rgba(34,211,238,0.7)]"
                            : isCompletedCard
                            ? "bg-indigo-500/25 text-indigo-300 border border-indigo-400/35"
                            : "bg-white/[0.06] text-slate-400 border border-white/10"
                        }`}
                      >
                        {proc.stepNumber}
                      </span>

                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider transition-colors duration-500 ${
                          isCardActive
                            ? "bg-cyan-400/15 text-cyan-300 border border-cyan-400/40"
                            : isCompletedCard
                            ? "bg-emerald-400/10 text-emerald-300 border border-emerald-400/25"
                            : "bg-white/[0.04] text-slate-500 border border-white/10"
                        }`}
                      >
                        {isCardActive
                          ? "Executing"
                          : isCompletedCard
                          ? "Passed"
                          : "Queued"}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg sm:text-xl font-bold text-white">
                      {proc.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-400">
                      {proc.subtitle}
                    </p>

                    {/* Sequential Sub-steps */}
                    <div className="mt-5 space-y-2.5">
                      {proc.subSteps.map((sub, subIdx) => {
                        const isSubActive =
                          isCardActive && activeSubIdx === subIdx;
                        const isSubDone =
                          (isCardActive && activeSubIdx > subIdx) ||
                          isCompletedCard;

                        return (
                          <div
                            key={sub.step}
                            className={`flex items-center justify-between gap-3 rounded-xl border px-3 py-2.5 transition-all duration-500 ${
                              isSubActive
                                ? "border-cyan-400/60 bg-cyan-400/15 shadow-[0_0_20px_rgba(34,211,238,0.16)] scale-[1.015]"
                                : isSubDone
                                ? "border-emerald-400/25 bg-emerald-500/[0.07]"
                                : "border-white/[0.06] bg-white/[0.02]"
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold transition-colors duration-500 ${
                                  isSubActive
                                    ? "bg-cyan-300 text-slate-950"
                                    : isSubDone
                                    ? "bg-emerald-400/20 text-emerald-300"
                                    : "bg-white/10 text-slate-400"
                                }`}
                              >
                                {sub.step}
                              </span>
                              <div className="min-w-0">
                                <p
                                  className={`truncate text-xs font-semibold ${
                                    isSubActive
                                      ? "text-white"
                                      : isSubDone
                                      ? "text-slate-200"
                                      : "text-slate-300"
                                  }`}
                                >
                                  {sub.label}
                                </p>
                                <p className="truncate text-[11px] text-slate-400">
                                  {sub.detail}
                                </p>
                              </div>
                            </div>

                            {isSubDone ? (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                            ) : (
                              <span
                                className={`h-2 w-2 shrink-0 rounded-full transition-colors duration-500 ${
                                  isSubActive
                                    ? "bg-cyan-300 shadow-[0_0_10px_#22d3ee]"
                                    : "bg-slate-700"
                                }`}
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-5 pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs font-medium text-cyan-300/90">
                    <span>{proc.linkLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </motion.div>

                {/* Animated Link & Traveling Circle Dot between Cards */}
                {cardIdx < WORKFLOW_PROCESSES.length - 1 && (
                  <div className="relative flex items-center justify-center py-2 lg:py-0">
                    {/* Desktop Horizontal Connector */}
                    <div className="hidden lg:flex relative w-full items-center">
                      <div className="h-[2px] w-full bg-gradient-to-r from-cyan-400/30 via-indigo-400/40 to-cyan-400/30" />
                      {isTransitFromHere && (
                        <motion.div
                          key={`dot-h-${cardIdx}`}
                          initial={{ left: "0%", opacity: 0.4, scale: 0.7 }}
                          animate={{ left: "100%", opacity: 1, scale: 1.15 }}
                          transition={{ duration: 0.9, ease: "easeInOut" }}
                          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
                        >
                          <div className="h-3.5 w-3.5 rounded-full bg-cyan-300 shadow-[0_0_20px_4px_rgba(34,211,238,0.95)] ring-4 ring-cyan-400/25" />
                        </motion.div>
                      )}
                      {!isTransitFromHere && (
                        <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-600" />
                      )}
                    </div>

                    {/* Mobile / Tablet Vertical Connector */}
                    <div className="flex lg:hidden relative h-12 items-center justify-center">
                      <div className="h-full w-[2px] bg-gradient-to-b from-cyan-400/35 via-indigo-400/40 to-cyan-400/35" />
                      {isTransitFromHere && (
                        <motion.div
                          key={`dot-v-${cardIdx}`}
                          initial={{ top: "0%", opacity: 0.4, scale: 0.7 }}
                          animate={{ top: "100%", opacity: 1, scale: 1.15 }}
                          transition={{ duration: 0.9, ease: "easeInOut" }}
                          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
                        >
                          <div className="h-3.5 w-3.5 rounded-full bg-cyan-300 shadow-[0_0_20px_4px_rgba(34,211,238,0.95)] ring-4 ring-cyan-400/25" />
                        </motion.div>
                      )}
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
