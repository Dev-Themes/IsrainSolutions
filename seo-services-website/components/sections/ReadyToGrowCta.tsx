"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export const ReadyToGrowCta: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#000511] relative overflow-hidden border-b border-sky-500/20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" delay={100}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#1FA9E0]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1FA9E0]" />
                <span>READY TO START?</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                Tell us what you need.
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Share your target page and we&apos;ll help you choose a service.
              </p>
            </div>

            <div className="flex-shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-sky-400/50 hover:border-[#1FA9E0] bg-[#071940] hover:bg-[#0c2864] text-white text-xs font-semibold uppercase tracking-wider transition-all duration-200 shadow-md group"
              >
                <span>Contact us</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#1FA9E0] transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
