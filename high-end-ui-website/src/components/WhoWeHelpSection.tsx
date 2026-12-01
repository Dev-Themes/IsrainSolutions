"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ShieldAlert,
  Scale,
  Cpu,
  BriefcaseBusiness,
  Check,
} from "lucide-react";
import { WHO_WE_HELP_CARDS } from "@/lib/content";

const AUDIENCE_ICONS = {
  "risk-officers": ShieldAlert,
  "legal-counsel": Scale,
  "data-architects": Cpu,
  "portfolio-leads": BriefcaseBusiness,
} as const;

const ACCENT_MAP = {
  cyan: "border-cyan-400/30 bg-cyan-500/10 text-cyan-300",
  indigo: "border-indigo-400/30 bg-indigo-500/10 text-indigo-300",
  emerald: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
  violet: "border-violet-400/30 bg-violet-500/10 text-violet-300",
};

export function WhoWeHelpSection() {
  return (
    <section
      id="who-we-help"
      className="relative z-10 py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-flex items-center rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300">
            Who We Help
          </span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Built for leaders accountable{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              for every clause.
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-400">
            Tailored workflows for compliance, legal, engineering, and capital
            allocation leadership.
          </p>
        </motion.div>

        {/* 4 Cards: Left cards slide from LEFT, Right cards slide from RIGHT, inner content fades in */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {WHO_WE_HELP_CARDS.map((card, idx) => {
            const Icon =
              AUDIENCE_ICONS[card.id as keyof typeof AUDIENCE_ICONS] ?? Cpu;
            const isLeft = card.column === "left";

            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, x: isLeft ? -48 : 48 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{
                  duration: 0.72,
                  delay: Math.floor(idx / 2) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B101D]/92 p-6 sm:p-8 transition-[border-color,box-shadow] duration-300 hover:border-cyan-400/40 hover:shadow-[0_18px_50px_rgba(34,211,238,0.1)] will-change-transform"
              >
                {/* Staggered Fade Transitions for internal content */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, delay: 0.2 }}
                  className="flex items-center gap-3.5"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${ACCENT_MAP[card.accent]}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-300">
                    {card.badge}
                  </span>
                </motion.div>

                <motion.h3
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, delay: 0.32 }}
                  className="mt-5 text-xl font-bold text-white"
                >
                  {card.role}
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, delay: 0.42 }}
                  className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-400"
                >
                  {card.description}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, delay: 0.52 }}
                  className="mt-5 flex items-center gap-2 border-t border-white/[0.07] pt-4 text-xs font-medium text-cyan-300"
                >
                  <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{card.impact}</span>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
