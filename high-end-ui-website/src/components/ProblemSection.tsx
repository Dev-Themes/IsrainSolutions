"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { PROBLEM_ITEMS } from "@/lib/content";

export function ProblemSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="problem"
      className="relative z-10 py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading enters from top */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-flex items-center rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300">
            The Problem
          </span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Critical intelligence is buried in{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              unstructured noise.
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-400">
            Enterprise risk rarely hides in databases—it hides in sprawling
            contracts, scanned filings, and inconsistent appendices.
          </p>
        </motion.div>

        {/* Bulletins sliding from the LEFT into their aligned slots */}
        <div className="mt-14 space-y-4">
          {PROBLEM_ITEMS.map((item, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, x: -42 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{
                  duration: 0.68,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx(null)}
                tabIndex={0}
                className={`group relative overflow-hidden rounded-2xl border p-5 sm:p-7 transition-[border-color,background-color,box-shadow] duration-300 focus:outline-none will-change-transform ${
                  isHovered
                    ? "border-cyan-400/45 bg-slate-900/92 shadow-[0_16px_44px_rgba(34,211,238,0.12)]"
                    : "border-white/[0.08] bg-[#0B101D]/90 hover:border-white/20"
                }`}
              >
                {/* Left illuminated accent bar on hover */}
                <div
                  className={`absolute inset-y-0 left-0 w-1 transition-all duration-300 ${
                    isHovered
                      ? "bg-gradient-to-b from-cyan-400 via-sky-400 to-indigo-500 opacity-100"
                      : "bg-transparent opacity-0"
                  }`}
                />

                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-7">
                  {/* Number that smoothly bolds & glows on hover */}
                  <div className="flex items-center justify-between sm:block shrink-0 sm:w-16">
                    <span
                      className={`inline-block font-mono text-2xl sm:text-3xl tracking-tight transition-all duration-300 ${
                        isHovered
                          ? "font-black text-cyan-300 scale-110 drop-shadow-[0_0_14px_rgba(34,211,238,0.65)]"
                          : "font-light text-slate-500"
                      }`}
                    >
                      {item.number}
                    </span>

                    <span className="sm:hidden rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-mono text-slate-300">
                      {item.metric}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <h3
                        className={`text-lg sm:text-xl font-semibold transition-colors duration-300 ${
                          isHovered ? "text-white" : "text-slate-100"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <span
                        className={`hidden sm:inline-flex shrink-0 rounded-full border px-3 py-1 text-xs font-mono transition-colors duration-300 ${
                          isHovered
                            ? "border-cyan-400/40 bg-cyan-400/15 text-cyan-200"
                            : "border-white/10 bg-white/[0.04] text-slate-400"
                        }`}
                      >
                        {item.metric}
                      </span>
                    </div>
                    <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
