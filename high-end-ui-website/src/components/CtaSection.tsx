"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

export function CtaSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="cta"
      className="relative z-10 py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-cyan-400/25 bg-gradient-to-br from-[#0A1124] via-[#0B122B] to-[#080B18] px-6 py-14 sm:px-12 sm:py-20 text-center shadow-[0_30px_100px_rgba(0,0,0,0.65)]"
        >
          {/* Ambient Glows */}
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-400/20 blur-[110px]" />
          <div className="pointer-events-none absolute -bottom-24 right-1/4 h-56 w-56 rounded-full bg-indigo-500/20 blur-[110px]" />

          <div className="relative z-10 mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              The AxiomFlow Standard
            </span>

            <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              The future of verifiable intelligence{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                begins here.
              </span>
            </h2>

            <p className="mt-4 text-sm sm:text-lg text-slate-300">
              Request a private architectural walkthrough tailored to your
              contract volumes, compliance mandates, and deployment perimeter.
            </p>

            {/* Interactive Demo Request Bar */}
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-9 inline-flex items-center gap-2.5 rounded-2xl border border-emerald-400/40 bg-emerald-500/10 px-6 py-4 text-sm font-medium text-emerald-200"
              >
                <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                <span>
                  Briefing request registered for{" "}
                  <strong className="text-white">{email}</strong>. Our solution
                  architects will reach out shortly.
                </span>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-9 mx-auto flex max-w-lg flex-col sm:flex-row items-stretch gap-3"
              >
                <label htmlFor="briefing-email" className="sr-only">
                  Work email address
                </label>
                <input
                  id="briefing-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your enterprise work email"
                  className="flex-1 rounded-full border border-white/15 bg-black/40 px-5 py-3.5 text-sm text-white placeholder:text-slate-400 backdrop-blur-md focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
                />
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.35)] transition-all hover:scale-[1.02] hover:shadow-[0_0_38px_rgba(34,211,238,0.5)]"
                >
                  <span>Book Briefing</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
