"use client";

import React, { useState } from "react";
import Link from "next/link";
import { servicesData, ServiceItem } from "@/content/services";
import { ArrowRight, MessageSquare, Globe, Newspaper, Layers, Sparkles, Trophy, ShieldCheck, Award, Megaphone, PenTool } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const iconMap: Record<string, React.ElementType> = {
  "niche-guest-posts": Globe,
  "general-guest-posts": Newspaper,
  "niche-edits": Layers,
  "casino-igaming-guest-posts": Sparkles,
  "off-page-seo-packages": Trophy,
  "niche-blog-comments": MessageSquare,
  "pbn-links": ShieldCheck,
  "wikipedia-links": Award,
  "press-releases": Megaphone,
  "seo-content-writing": PenTool,
};

export const ServiceTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"guest-posts" | "links" | "content-pr">("guest-posts");

  const tabs = [
    {
      id: "guest-posts" as const,
      label: "Guest Post & Niche Edit",
      count: 4,
    },
    {
      id: "links" as const,
      label: "Links",
      count: 4,
    },
    {
      id: "content-pr" as const,
      label: "Content and PR",
      count: 2,
    },
  ];

  const filteredServices = servicesData.filter((s) => s.tab === activeTab);

  return (
    <section className="bg-gradient-to-b from-[#00081d] via-[#020b24] to-[#010615] py-20 lg:py-24 border-b border-sky-500/20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: Left Eyebrow & Title, Right Subtitle */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
          <div className="lg:col-span-7 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#1FA9E0]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1FA9E0]" />
              <span>LINK BUILDING SERVICES</span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
              A link building service for every starting point.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Pick the kind of placement that suits your campaign. Each order is reviewed for topic fit before it moves ahead.
            </p>
          </div>
        </div>

        {/* Tab Controls */}
        <div
          role="tablist"
          aria-label="Service Categories"
          className="flex items-center justify-start overflow-x-auto pb-4 sm:pb-0 gap-2.5 mb-8 no-scrollbar"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap flex items-center gap-2 cursor-pointer",
                  isActive
                    ? "bg-[#0c234b] text-white border border-[#1FA9E0] shadow-[0_0_20px_rgba(31,169,224,0.25)]"
                    : "bg-[#040f29]/80 text-slate-400 border border-sky-500/20 hover:text-white hover:border-sky-500/40"
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "text-[10px] px-1.5 py-0.2 rounded-full",
                    isActive ? "bg-[#1FA9E0] text-slate-950 font-bold" : "bg-white/10 text-slate-300"
                  )}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 2x2 Interactive Services Grid */}
        <div
          role="tabpanel"
          id={`panel-${activeTab}`}
          aria-labelledby={`tab-${activeTab}`}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6"
        >
          {filteredServices.map((service, idx) => {
            const Icon = iconMap[service.id] || Globe;
            const numberLabel = String(idx + 1).padStart(2, "0");

            return (
              <div
                key={service.id}
                className="group relative rounded-2xl bg-[#040f29]/90 border border-sky-500/20 hover:border-sky-400/60 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(31,169,224,0.12)]"
              >
                <div className="space-y-4">
                  {/* Top: Icon + Number Tag */}
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/25 text-[#1FA9E0] flex items-center justify-center group-hover:scale-105 group-hover:bg-[#1FA9E0] group-hover:text-slate-950 transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-semibold text-slate-500">
                      {numberLabel}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-sky-300 transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                      {service.tagline}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="pt-2">
                    <span className="text-base sm:text-lg font-bold text-white font-mono">
                      From ${service.startingPrice}
                    </span>
                  </div>
                </div>

                {/* Minimal Pill Action Button */}
                <div className="pt-6">
                  <Link
                    href={`/services/${service.slug}`}
                    className="w-full py-2.5 px-4 rounded-full border border-sky-500/30 hover:border-[#1FA9E0] text-sky-200 hover:text-slate-950 hover:bg-[#1FA9E0] text-xs font-semibold tracking-wider transition-all duration-200 flex items-center justify-center gap-1.5 shadow-sm group-hover:border-sky-400"
                  >
                    <span>View service details</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Minimal Bottom Consultation Bar */}
        <div className="mt-8 rounded-2xl bg-[#040f29] border border-sky-500/25 p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
            <span className="text-[#1FA9E0] text-base font-bold">✦</span>
            <span>
              <strong>Not sure which placement is right?</strong> Share your URL and target topic; we&apos;ll help you find a suitable starting point.
            </span>
          </div>

          <div className="flex items-center gap-2.5 flex-shrink-0 w-full sm:w-auto">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-sky-400/40 hover:border-sky-300 bg-[#071940] hover:bg-[#0c2864] text-white text-xs font-semibold transition-all text-center flex items-center justify-center gap-1.5"
            >
              <span>Discuss your brief</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#1FA9E0]" />
            </Link>

            <a
              href={siteConfig.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Direct WhatsApp Chat"
              className="w-10 h-10 rounded-full bg-[#25D366]/20 hover:bg-[#25D366] text-[#25D366] hover:text-slate-950 border border-[#25D366]/40 flex items-center justify-center transition-all flex-shrink-0"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
