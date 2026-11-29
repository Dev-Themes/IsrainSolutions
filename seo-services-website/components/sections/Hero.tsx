"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronDown, Check, Plus, ExternalLink } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export const Hero: React.FC = () => {
  const [activeStage, setActiveStage] = useState<number>(3);

  return (
    <section className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-sky-500/20 bg-gradient-to-b from-[#00081d] via-[#020b24] to-[#010615]">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[600px] h-[500px] bg-sky-500/10 blur-[140px] pointer-events-none -z-10 rounded-full" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-blue-600/10 blur-[130px] pointer-events-none -z-10 rounded-full" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Eyebrow, Main Headline, Sub-headline & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <ScrollReveal direction="left" delay={100} duration={800}>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#1FA9E0]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1FA9E0]" />
                <span>LINK BUILDING SERVICES</span>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={200} duration={800}>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-[1.12]">
                Link building services on real sites in your{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1FA9E0] to-[#38bdf8]">
                  niche.
                </span>
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={300} duration={800}>
              <div className="space-y-2">
                <h2 className="text-base sm:text-lg font-bold text-white">
                  Earn relevant links. Build lasting visibility.
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                  Grow your brand with carefully matched guest posts, niche edits, and content placements. We focus on relevant websites and share a clear delivery report when your links go live.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={400} duration={800}>
              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1FA9E0] hover:bg-[#38bdf8] text-slate-950 font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-[0_0_25px_rgba(31,169,224,0.35)] active:scale-95 group text-center"
                >
                  <span>See services and prices</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <a
                  href={siteConfig.contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-sky-400/40 bg-[#06163b]/70 hover:bg-[#0a2355] hover:border-sky-300 text-white font-semibold text-xs uppercase tracking-wider transition-all duration-200 shadow-sm text-center"
                >
                  <span>Ask about your order</span>
                  <ExternalLink className="w-3.5 h-3.5 text-sky-400" />
                </a>
              </div>

              <p className="text-xs text-slate-400 pt-1 flex items-center gap-1.5">
                <span className="text-[#1FA9E0]">✦</span>
                <span>Relevant websites. Thoughtful outreach. Clear delivery.</span>
              </p>
            </ScrollReveal>

            {/* 3 Minimal Pillars */}
            <ScrollReveal direction="left" delay={500} duration={800}>
              <div className="pt-4 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-300 font-medium border-t border-sky-500/15">
                <span className="flex items-center gap-1.5">
                  <span className="text-[#1FA9E0] font-bold">❖</span>
                  Manual site selection
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-[#1FA9E0] font-bold">~</span>
                  Niche-relevant content
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-[#1FA9E0] font-bold">↗</span>
                  Live URL reporting
                </span>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Live Interactive Placement Report & Flow Card */}
          <div className="lg:col-span-5">
            <ScrollReveal direction="right" delay={250} duration={800}>
              <div className="relative rounded-2xl bg-[#040f29] border border-sky-500/30 p-5 sm:p-6 shadow-[0_25px_60px_rgba(2,8,23,0.98),0_0_35px_rgba(31,169,224,0.18)] space-y-4">
                
                {/* Header Bar */}
                <div className="flex items-center justify-between pb-3 border-b border-sky-500/20 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-semibold text-white tracking-wide">Link report</span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-white cursor-pointer transition-colors">
                    <span>Placement status</span>
                    <ChevronDown className="w-3.5 h-3.5 text-sky-400" />
                  </div>
                </div>

                {/* Campaign Header & Floating Status Card */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#1FA9E0] font-bold block">
                      CAMPAIGN OVERVIEW
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-white tracking-tight mt-0.5">
                      Links placed with care
                    </h3>
                    <span className="text-xs text-slate-400">Relevant. Reviewed. Reported.</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-[#081d45] border border-sky-500/30 text-[11px] text-sky-200 shadow-sm max-w-[170px]">
                    <div className="flex items-center gap-1 text-sky-300 font-bold">
                      <Plus className="w-3 h-3 text-[#1FA9E0]" />
                      <span>Site selected</span>
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-0.5 leading-tight">
                      Every niche has its own fit.
                    </span>
                  </div>
                </div>

                {/* Cyan Performance Curve Chart */}
                <div className="relative h-20 w-full overflow-hidden rounded-lg bg-[#020817]/60 border border-sky-500/15">
                  <svg
                    viewBox="0 0 400 80"
                    preserveAspectRatio="none"
                    className="w-full h-full"
                  >
                    <defs>
                      <linearGradient id="cyanGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#1FA9E0" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#1FA9E0" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {/* Area under curve */}
                    <path
                      d="M0,65 Q80,60 140,45 T280,25 T400,10 L400,80 L0,80 Z"
                      fill="url(#cyanGradient)"
                    />
                    {/* Glowing curve line */}
                    <path
                      d="M0,65 Q80,60 140,45 T280,25 T400,10"
                      fill="none"
                      stroke="#1FA9E0"
                      strokeWidth="2.5"
                    />
                    {/* Endpoint dot */}
                    <circle cx="400" cy="10" r="4" fill="#38bdf8" className="animate-pulse" />
                  </svg>
                </div>

                {/* Workflow Stepper Grid */}
                <div className="grid grid-cols-6 gap-1 text-center font-mono text-[9px] uppercase tracking-wider text-slate-400 pb-2 border-b border-sky-500/15">
                  {["BRIEF", "SITE", "TOPIC", "WRITE", "CHECK", "LIVE"].map((step, idx) => (
                    <button
                      key={step}
                      type="button"
                      onClick={() => setActiveStage(idx + 1)}
                      className={cn(
                        "py-1 rounded transition-colors cursor-pointer",
                        activeStage >= idx + 1 ? "text-[#1FA9E0] font-bold bg-sky-500/10" : "hover:text-slate-200"
                      )}
                    >
                      {step}
                    </button>
                  ))}
                </div>

                {/* Interactive Status List */}
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between p-2 rounded-lg bg-[#06173d]/50 hover:bg-[#06173d] transition-colors">
                    <span className="text-white font-medium">Relevant website</span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                      Matched to your niche
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2 rounded-lg bg-[#06173d]/50 hover:bg-[#06173d] transition-colors">
                    <span className="text-white font-medium">Editorial content</span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                      Custom written topic
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    </span>
                  </div>

                  {/* Active Floating Live Pill */}
                  <div className="p-2.5 rounded-xl bg-gradient-to-r from-emerald-950/80 to-[#041c38] border border-emerald-500/40 text-emerald-200 text-xs flex items-center justify-between shadow-[0_0_20px_rgba(16,185,129,0.15)]">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <strong className="text-white font-semibold">Link is live</strong>
                      <span className="text-[11px] text-emerald-300/80 hidden sm:inline">— URL in your report.</span>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  </div>

                  <div className="flex items-center justify-between p-2 rounded-lg bg-[#06173d]/50 hover:bg-[#06173d] transition-colors">
                    <span className="text-white font-medium">Full report</span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                      Shared after delivery
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    </span>
                  </div>
                </div>

              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
};
