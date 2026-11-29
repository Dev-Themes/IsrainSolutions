"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  faqs: FaqItem[];
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({
  faqs,
  eyebrow = "GOOD QUESTIONS",
  title = "Before we get started.",
  subtitle = "A few helpful answers about working together and what to expect.",
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-gradient-to-b from-[#00081d] via-[#020b24] to-[#010615] py-20 lg:py-28 relative overflow-hidden border-b border-sky-500/20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Heading, Subtitle & Link */}
          <div className="lg:col-span-5 space-y-4">
            <ScrollReveal direction="left" delay={100}>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#1FA9E0]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1FA9E0]" />
                <span>{eyebrow}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mt-2">
                {title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-2 max-w-md">
                {subtitle}
              </p>
              <div className="pt-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#1FA9E0] hover:text-white transition-colors group"
                >
                  <span>Have another question?</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Clean Minimalist Accordion */}
          <div className="lg:col-span-7 divide-y divide-sky-500/20 border-y border-sky-500/20">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;

              return (
                <ScrollReveal
                  key={idx}
                  direction="up"
                  delay={120 + idx * 50}
                  duration={600}
                >
                  <div className="py-4 sm:py-5">
                    <button
                      type="button"
                      onClick={() => toggleIndex(idx)}
                      aria-expanded={isOpen}
                      className="w-full text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none group"
                    >
                      <span className="text-sm sm:text-base font-semibold text-white group-hover:text-[#1FA9E0] transition-colors leading-snug">
                        {faq.question.replace(/^\d+\.\s*/, "")}
                      </span>
                      <div
                        className={cn(
                          "w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all",
                          isOpen
                            ? "text-[#1FA9E0]"
                            : "text-slate-400 group-hover:text-white"
                        )}
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </div>
                    </button>

                    {/* Content */}
                    <div
                      className={cn(
                        "grid transition-[grid-template-rows] duration-300 ease-out",
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      )}
                    >
                      <div className="overflow-hidden">
                        <div className="pt-3 text-xs sm:text-sm text-slate-300 leading-relaxed pr-6">
                          <p>{faq.answer}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};
