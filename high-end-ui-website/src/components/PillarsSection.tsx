"use client";

import React from "react";
import { motion } from "framer-motion";
import { Fingerprint, ServerCog, Users } from "lucide-react";
import { WHY_PILLARS } from "@/lib/content";

const PILLAR_ICONS = [Fingerprint, ServerCog, Users];

export function PillarsSection() {
  return (
    <section
      id="why-it-matters"
      className="relative z-10 py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-indigo-300">
              Why It Matters
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Engineered for high-stakes{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                regulated decisions.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-slate-400">
            Zero-hallucination architecture paired with sovereign deployment and
            full audit traceability.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {WHY_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            const initialOffset =
              idx === 0
                ? { opacity: 0, x: -40 }
                : idx === 2
                ? { opacity: 0, x: 40 }
                : { opacity: 0, y: 40 };

            return (
              <motion.div
                key={pillar.title}
                initial={initialOffset}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{
                  duration: 0.72,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B101D]/92 p-6 sm:p-7 transition-[border-color,box-shadow] duration-300 hover:border-cyan-400/40 hover:shadow-[0_18px_45px_rgba(0,0,0,0.5)] will-change-transform"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-mono tracking-wider text-slate-300">
                    {pillar.badge}
                  </span>
                </div>

                <h3 className="mt-6 text-lg sm:text-xl font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
