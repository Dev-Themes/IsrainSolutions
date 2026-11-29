"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  ArrowRight,
  Check,
  Send,
  AlertCircle,
  Sparkles,
  ShieldCheck,
  MessageSquare,
  Clock,
  Layers,
  Globe,
  Tag,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

// Schema for designated service brief
const serviceOrderSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid work email address."),
  phoneOrTelegram: z.string().optional(),
  targetUrl: z.string().min(3, "Please provide your target website or landing page URL."),
  selectedPackage: z.string().min(1, "Please select an order package."),
  anchorText: z.string().optional(),
  nicheOrTopic: z.string().optional(),
  specialNotes: z.string().optional(),
  honeypot: z.string().optional(),
});

type ServiceOrderFormData = z.infer<typeof serviceOrderSchema>;

export interface PackageTier {
  id: string;
  name: string;
  price: number;
  highlight?: string;
  desc: string;
}

interface ServiceConfig {
  defaultTiers: PackageTier[];
  urlLabel: string;
  urlPlaceholder: string;
  anchorLabel: string;
  anchorPlaceholder: string;
  nicheLabel: string;
  nicheOptions: string[];
  notesPlaceholder: string;
}

const serviceSpecificConfigs: Record<string, ServiceConfig> = {
  "niche-guest-posts": {
    defaultTiers: [
      { id: "1-post", name: "1 Niche Guest Post", price: 100, highlight: "Single Placement", desc: "DA 30+, 500+ words, permanent dofollow link" },
      { id: "2-posts", name: "2 Niche Guest Posts", price: 200, highlight: "Most Popular", desc: "Dual authority push across 2 distinct niche blogs" },
      { id: "5-posts", name: "5 Niche Guest Posts", price: 480, highlight: "Authority Blitz", desc: "5 distinct domains, anchor diversification, save $20" },
    ],
    urlLabel: "Target Landing Page to Rank",
    urlPlaceholder: "https://yourdomain.com/targeted-page",
    anchorLabel: "Primary Target Anchor Text(s)",
    anchorPlaceholder: "e.g. project management software, best crm for real estate",
    nicheLabel: "Your Industry / Topical Niche",
    nicheOptions: ["Technology & SaaS", "Business & Finance", "Health & Wellness", "Real Estate", "E-commerce", "Crypto & Web3", "Education", "Travel & Lifestyle", "General"],
    notesPlaceholder: "Any specific editorial guidelines, competitor examples, or publisher requirements?",
  },
  "general-guest-posts": {
    defaultTiers: [
      { id: "1-gen", name: "1 General Guest Post (2 Links)", price: 10, highlight: "Starter", desc: "DA 20+ multi-topic site, 700+ words, 2 dofollow links" },
      { id: "5-gen", name: "5 General Guest Posts (10 Links)", price: 48, highlight: "Popular Tier", desc: "5 distinct blogs, 10 dofollow links, anchor diversification" },
      { id: "10-gen", name: "10 General Guest Posts (20 Links)", price: 90, highlight: "Best Value", desc: "10 distinct blogs, rapid indexation, high volume equity" },
    ],
    urlLabel: "Target Website / Page URLs",
    urlPlaceholder: "https://yourdomain.com/page-1 (or up to 2 target URLs)",
    anchorLabel: "Anchor Text(s) (Up to 2 per post)",
    anchorPlaceholder: "e.g. brand name, targeted keyword",
    nicheLabel: "Preferred Broad Category",
    nicheOptions: ["Multi-Topic / General", "Business", "Tech", "Lifestyle", "News & Media"],
    notesPlaceholder: "Any special instructions or preferred article topics?",
  },
  "niche-edits": {
    defaultTiers: [
      { id: "1-edit", name: "1 Curated Niche Edit", price: 50, highlight: "Single Placement", desc: "Inserted into an aged, indexed article with search history" },
      { id: "2-edits", name: "2 Curated Niche Edits", price: 100, highlight: "Most Popular", desc: "Two distinct indexed pages for fast link equity transfer" },
      { id: "5-edits", name: "5 Curated Niche Edits", price: 230, highlight: "Authority Pack", desc: "Five indexed in-content insertions, save $20" },
    ],
    urlLabel: "Target URL to Promote",
    urlPlaceholder: "https://yourdomain.com/landing-page",
    anchorLabel: "Target Anchor Text & Context",
    anchorPlaceholder: "e.g. 'cloud backup solutions' (plus sentence preference if any)",
    nicheLabel: "Target Publication Niche",
    nicheOptions: ["Technology & Software", "Finance & Investing", "Health & Fitness", "Home & Garden", "Digital Marketing", "Law & Legal", "Other"],
    notesPlaceholder: "Do you have specific aged URLs in mind, or should our team match relevant pre-indexed articles?",
  },
  "casino-igaming-guest-posts": {
    defaultTiers: [
      { id: "1-casino", name: "1 Casino / Betting Post", price: 30, highlight: "Single Placement", desc: "Verified publisher that explicitly accepts gaming content" },
      { id: "3-casino", name: "3 Casino / Betting Posts", price: 85, highlight: "Popular Tier", desc: "3 distinct gaming blogs, permanent contextual links" },
      { id: "5-casino", name: "5 Casino / Betting Posts", price: 140, highlight: "Affiliate Push", desc: "5 gaming placements, save $10, ideal for sportsbooks/casinos" },
    ],
    urlLabel: "Gaming / Casino Target URL",
    urlPlaceholder: "https://yourdomain.com/casino-review-or-bonus",
    anchorLabel: "Target Anchor Text",
    anchorPlaceholder: "e.g. best crypto casino, sports betting bonus",
    nicheLabel: "Gaming Sub-Category",
    nicheOptions: ["Online Casino & Slots", "Sports Betting & Odds", "Crypto / Web3 Gaming", "Poker & Table Games", "Affiliate Review Site"],
    notesPlaceholder: "Do you require clean dofollow without sponsor disclaimer tags?",
  },
  "off-page-seo-packages": {
    defaultTiers: [
      { id: "pkg-starter", name: "Starter URL Boost", price: 50, highlight: "1 Page Focus", desc: "Tier 1 contextual guest post + 5 supporting Tier 2 links" },
      { id: "pkg-growth", name: "Growth Authority Tier", price: 150, highlight: "Most Popular", desc: "3 Tier 1 placements + full Tier 2 equity network + drip indexing" },
      { id: "pkg-power", name: "Power Authority Blitz", price: 300, highlight: "Competitive Push", desc: "Comprehensive multi-tier link architecture for stubborn keywords" },
    ],
    urlLabel: "Target Website Domain / Main Page",
    urlPlaceholder: "https://yourdomain.com/main-commercial-category",
    anchorLabel: "Focus Keywords (3 to 5 phrases)",
    anchorPlaceholder: "Primary: keyword 1; Secondary: keyword 2, brand name",
    nicheLabel: "Industry Domain",
    nicheOptions: ["E-commerce / Retail", "SaaS / B2B Software", "Local / Service Business", "Affiliate / Niche Site", "Fintech / Finance", "Health & Medical"],
    notesPlaceholder: "Mention current Google ranking positions or top competitors to help us calibrate the tier distribution.",
  },
  "press-releases": {
    defaultTiers: [
      { id: "pr-std", name: "Standard Syndication", price: 100, highlight: "100+ Outlets", desc: "Syndicated to 100+ news sites, Google News inclusion, full report" },
      { id: "pr-prem", name: "Premium Guaranteed Wire", price: 250, highlight: "Top Tier Media", desc: "Distribution to 250+ outlets including major business journals" },
    ],
    urlLabel: "Target Website / Announcement URL",
    urlPlaceholder: "https://yourcompany.com",
    anchorLabel: "Brand / Company Name",
    anchorPlaceholder: "e.g. Acme Technologies Inc.",
    nicheLabel: "Press Release Topic Angle",
    nicheOptions: ["New Product / Feature Launch", "Company Milestone / Funding", "Partnership / Acquisition", "Brand Recognition / Award", "Executive Appointment"],
    notesPlaceholder: "Draft summary or press hook (or attach your completed release draft details).",
  },
  "seo-content-writing": {
    defaultTiers: [
      { id: "content-1000", name: "1,000 Words Article", price: 25, highlight: "Standard Post", desc: "100% human-written, keyword-structured, Copyscape passed" },
      { id: "content-2500", name: "2,500 Words In-Depth Guide", price: 60, highlight: "Pillar Content", desc: "Comprehensive topical article, H2/H3 architecture, FAQ schema" },
      { id: "content-5000", name: "5,000 Words Content Pack", price: 110, highlight: "Cluster Pack", desc: "Multiple articles or mega pillar guide with full revisions" },
    ],
    urlLabel: "Target Blog / Website Reference",
    urlPlaceholder: "https://yourdomain.com/blog",
    anchorLabel: "Primary Target Keyword(s)",
    anchorPlaceholder: "e.g. how to improve off-page seo, enterprise crm tools",
    nicheLabel: "Content Format",
    nicheOptions: ["Guest Post Article", "On-Site SEO Blog Post", "Comprehensive Pillar Guide", "Product Review / Comparison"],
    notesPlaceholder: "Tone of voice preference, target audience persona, or specific outline requirements.",
  },
  "niche-blog-comments": {
    defaultTiers: [
      { id: "comments-10", name: "10 Verified Comments", price: 15, highlight: "Profile Boost", desc: "DA 30+ relevant niche publications, thoughtful human comments" },
      { id: "comments-25", name: "25 Verified Comments", price: 35, highlight: "Popular Tier", desc: "Natural anchor diversity, approved live URLs spreadsheet" },
      { id: "comments-50", name: "50 Verified Comments", price: 65, highlight: "Max Diversity", desc: "Broad topical coverage, 50 distinct domain comments" },
    ],
    urlLabel: "Target Website URL",
    urlPlaceholder: "https://yourdomain.com",
    anchorLabel: "Name / Anchor Text Preference",
    anchorPlaceholder: "e.g. Personal name, Brand name, or Topical anchor",
    nicheLabel: "Target Industry",
    nicheOptions: ["Technology", "Business", "Marketing", "Health", "Lifestyle", "General"],
    notesPlaceholder: "Specific commentary angle or pages to distribute across.",
  },
  "pbn-links": {
    defaultTiers: [
      { id: "pbn-1", name: "1 Aged Domain Link", price: 10, highlight: "Single Link", desc: "DA 20–40+, unique IP & DNS, clean Wayback history vetted" },
      { id: "pbn-5", name: "5 Aged Domain Links", price: 45, highlight: "Popular Pack", desc: "5 distinct class-C IPs, contextual in-content placement" },
      { id: "pbn-10", name: "10 Aged Domain Links", price: 85, highlight: "Power Tier", desc: "10 distinct root domains, zero footprint architecture" },
    ],
    urlLabel: "Target URL to Power",
    urlPlaceholder: "https://yourdomain.com/target-page",
    anchorLabel: "Target Anchor Text",
    anchorPlaceholder: "e.g. exact match or partial match keyword",
    nicheLabel: "Topical Domain Category",
    nicheOptions: ["General / Tech", "Finance & Crypto", "Health & Sports", "Home & Lifestyle"],
    notesPlaceholder: "Clear risk guidance included: recommended for Tier 2 or secondary testing.",
  },
  "wikipedia-links": {
    defaultTiers: [
      { id: "wiki-1", name: "1 Verified Wikipedia Citation", price: 150, highlight: "Entity Trust", desc: "Editorial citation link on active Wikipedia page, 90+ DA trust" },
      { id: "wiki-2", name: "2 Verified Wikipedia Citations", price: 280, highlight: "Dual Authority", desc: "2 distinct Wikipedia topic citations with replacement warranty" },
    ],
    urlLabel: "Target Subject / Entity URL",
    urlPlaceholder: "https://yourdomain.com/original-research-or-brand",
    anchorLabel: "Citation Topic / Wikipedia Article Idea",
    anchorPlaceholder: "e.g. Industry research study, company entity history",
    nicheLabel: "Subject Area",
    nicheOptions: ["Technology / Science", "Business / Industry", "History / Culture", "Health / Medicine"],
    notesPlaceholder: "Links must conform to Wikipedia neutrality standards. Mention your source material or research study.",
  },
};

interface ServiceOrderFormProps {
  serviceSlug: string;
  serviceName: string;
  startingPrice: number;
  deliveryTime: string;
  category?: "guest-posts" | "links" | "content-pr";
}

export const ServiceOrderForm: React.FC<ServiceOrderFormProps> = ({
  serviceSlug,
  serviceName,
  startingPrice,
  deliveryTime,
}) => {
  const config: ServiceConfig = serviceSpecificConfigs[serviceSlug] || {
    defaultTiers: [
      { id: "basic", name: `1 ${serviceName} Placement`, price: startingPrice, highlight: "Starter", desc: `Verified manual placement, live URL report` },
      { id: "popular", name: `2 ${serviceName} Placements`, price: startingPrice * 2, highlight: "Popular", desc: `Two placements for doubled ranking authority` },
      { id: "advanced", name: `3 ${serviceName} Placements`, price: startingPrice * 3, highlight: "Authority", desc: `Three placements for competitive niches` },
    ],
    urlLabel: "Target URL to Promote",
    urlPlaceholder: "https://yourdomain.com/page",
    anchorLabel: "Target Anchor Text(s)",
    anchorPlaceholder: "e.g. primary keyword, brand name",
    nicheLabel: "Topical Industry",
    nicheOptions: ["Technology & SaaS", "Business & Finance", "Health & Wellness", "General"],
    notesPlaceholder: "Any special requirements or instructions?",
  };

  const [selectedTier, setSelectedTier] = useState<PackageTier>(config.defaultTiers[0]);
  const [selectedNiche, setSelectedNiche] = useState<string>(config.nicheOptions[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<ServiceOrderFormData>({
    resolver: zodResolver(serviceOrderSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phoneOrTelegram: "",
      targetUrl: "",
      selectedPackage: `${config.defaultTiers[0].name} ($${config.defaultTiers[0].price})`,
      anchorText: "",
      nicheOrTopic: config.nicheOptions[0],
      specialNotes: "",
      honeypot: "",
    },
  });

  const targetUrlValue = watch("targetUrl");
  const anchorTextValue = watch("anchorText");

  const handleSelectTier = (tier: PackageTier) => {
    setSelectedTier(tier);
    setValue("selectedPackage", `${tier.name} ($${tier.price})`, { shouldValidate: true });
  };

  const handleSelectNiche = (niche: string) => {
    setSelectedNiche(niche);
    setValue("nicheOrTopic", niche, { shouldValidate: true });
  };

  const onSubmit = async (data: ServiceOrderFormData) => {
    if (data.honeypot) {
      setSubmitStatus("success");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: data.fullName,
          email: data.email,
          website: data.targetUrl,
          service: `${serviceName} — ${data.selectedPackage}`,
          budget: `$${selectedTier.price}`,
          targetDetails: `Service: ${serviceName}
Selected Tier: ${data.selectedPackage}
Niche/Format: ${data.nicheOrTopic || selectedNiche}
Target URL: ${data.targetUrl}
Anchor Text: ${data.anchorText || "N/A"}
Phone/Telegram: ${data.phoneOrTelegram || "N/A"}
Notes: ${data.specialNotes || "None"}`,
          humanAnswer: "11",
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to submit brief right now. Please message our team on WhatsApp directly.");
      }

      setSubmitStatus("success");
      reset();
    } catch (err: unknown) {
      setSubmitStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please connect with us directly via WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // WhatsApp prefilled message
  const whatsappBriefText = encodeURIComponent(
    `Hello Israin Solutions, I would like to order ${serviceName}.\n` +
    `Tier: ${selectedTier.name} ($${selectedTier.price})\n` +
    `Target URL: ${targetUrlValue || "(Pending)"}\n` +
    `Anchor Text: ${anchorTextValue || "(To be discussed)"}\n` +
    `Niche: ${selectedNiche}`
  );

  const directWhatsAppUrl = `https://wa.me/${siteConfig.contact.whatsapp.replace(/[^0-9]/g, "")}?text=${whatsappBriefText}`;

  return (
    <div className="rounded-2xl bg-[#040e29]/95 border-2 border-sky-400/50 p-6 sm:p-8 shadow-[0_0_35px_rgba(56,189,248,0.22)] backdrop-blur-md">
      {/* Designated Header */}
      <div className="border-b border-sky-500/20 pb-5 mb-6 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/40 text-[11px] font-mono uppercase tracking-wider text-sky-300">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1FA9E0] animate-pulse" />
            <span>Designated Order Form • {serviceName}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Clock className="w-3.5 h-3.5 text-sky-400" />
            <span>Delivery: <strong>{deliveryTime}</strong></span>
          </div>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Submit your {serviceName.toLowerCase()} brief.
        </h3>
        <p className="text-xs sm:text-sm text-slate-300">
          Tailored intake for {serviceName}. We review your target URL and niche requirements, verify matching high-authority publications, and confirm your live delivery timeline.
        </p>
      </div>

      {submitStatus === "success" && (
        <div className="p-5 rounded-xl bg-emerald-950/90 border border-emerald-500/50 text-emerald-200 text-xs sm:text-sm mb-6 space-y-3">
          <div className="flex items-start gap-3">
            <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold text-white text-sm block">
                {serviceName} Brief Received!
              </strong>
              <span>
                Our outreach directors are reviewing your target page. We will contact you at your work email within 2 to 4 business hours with verified publisher matches.
              </span>
            </div>
          </div>
          <div className="pt-2 border-t border-emerald-500/30 flex items-center justify-between">
            <span className="text-xs text-emerald-300/90">Need instant confirmation?</span>
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Ping on WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      {submitStatus === "error" && (
        <div className="p-4 rounded-xl bg-rose-950/80 border border-rose-500/40 text-rose-200 text-xs mb-6 flex items-start gap-3">
          <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Honeypot */}
        <input type="text" {...register("honeypot")} className="hidden" tabIndex={-1} autoComplete="off" />

        {/* Step 1: Select Designated Package Tier */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-sky-400" />
              <span>1. Choose {serviceName} Tier</span>
              <span className="text-[#1FA9E0]">*</span>
            </label>
            <span className="text-xs font-mono font-bold text-sky-400">
              Selected: ${selectedTier.price}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {config.defaultTiers.map((tier) => {
              const isSelected = selectedTier.id === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => handleSelectTier(tier)}
                  className={cn(
                    "p-3 rounded-xl border text-left transition-all duration-150 relative flex flex-col justify-between group",
                    isSelected
                      ? "bg-gradient-to-b from-[#08285e] to-[#04173d] border-sky-400 shadow-[0_0_18px_rgba(56,189,248,0.3)] ring-1 ring-sky-400"
                      : "bg-[#06173d]/70 border-sky-500/25 hover:border-sky-400/60 hover:bg-[#06173d]"
                  )}
                >
                  {tier.highlight && (
                    <span className={cn(
                      "text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full w-max mb-1.5 block",
                      isSelected
                        ? "bg-[#1FA9E0] text-slate-950 font-black"
                        : "bg-sky-500/15 text-sky-300 border border-sky-400/30"
                    )}>
                      {tier.highlight}
                    </span>
                  )}
                  <div>
                    <h4 className="text-xs font-bold text-white group-hover:text-sky-300 transition-colors">
                      {tier.name}
                    </h4>
                    <span className="text-[11px] text-slate-300 line-clamp-2 mt-0.5">
                      {tier.desc}
                    </span>
                  </div>
                  <div className="pt-2 mt-2 border-t border-sky-500/15 flex items-center justify-between">
                    <strong className="text-sm font-mono font-bold text-white">
                      ${tier.price}
                    </strong>
                    <span className={cn(
                      "w-3.5 h-3.5 rounded-full flex items-center justify-center border text-[9px]",
                      isSelected
                        ? "bg-[#1FA9E0] border-[#1FA9E0] text-slate-950 font-bold"
                        : "border-sky-500/40 text-transparent"
                    )}>
                      ✓
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Target URL & Anchor Text (Designated) */}
        <div className="space-y-4 pt-1">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-sky-400" />
            <span>2. Target URL &amp; Placement Criteria</span>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-200 block">
                {config.urlLabel} <span className="text-[#1FA9E0]">*</span>
              </label>
              <input
                {...register("targetUrl")}
                type="text"
                placeholder={config.urlPlaceholder}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#06173d]/90 border border-sky-500/30 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-[#1FA9E0] focus:ring-1 focus:ring-[#1FA9E0] transition-all font-mono"
              />
              {errors.targetUrl && (
                <span className="text-[11px] text-rose-400 block">{errors.targetUrl.message}</span>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-200 block">
                {config.anchorLabel}
              </label>
              <input
                {...register("anchorText")}
                type="text"
                placeholder={config.anchorPlaceholder}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#06173d]/90 border border-sky-500/30 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-[#1FA9E0] focus:ring-1 focus:ring-[#1FA9E0] transition-all"
              />
            </div>
          </div>

          {/* Topical Niche / Format Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-sky-400" />
              <span>{config.nicheLabel}</span>
            </label>
            <div className="flex flex-wrap gap-1.5">
              {config.nicheOptions.map((niche) => {
                const isNicheSelected = selectedNiche === niche;
                return (
                  <button
                    key={niche}
                    type="button"
                    onClick={() => handleSelectNiche(niche)}
                    className={cn(
                      "px-3 py-1 rounded-full text-xs font-medium transition-all",
                      isNicheSelected
                        ? "bg-[#1FA9E0] text-slate-950 font-bold shadow-[0_0_10px_rgba(31,169,224,0.4)]"
                        : "bg-[#06173d]/80 text-slate-300 border border-sky-500/20 hover:border-sky-400 hover:text-white"
                    )}
                  >
                    {niche}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Step 3: Client Contact Details */}
        <div className="space-y-4 pt-1">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
            <Send className="w-3.5 h-3.5 text-sky-400" />
            <span>3. Delivery &amp; Contact Details</span>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-200 block">
                Your Full Name <span className="text-[#1FA9E0]">*</span>
              </label>
              <input
                {...register("fullName")}
                type="text"
                placeholder="e.g. Alex Morgan"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#06173d]/90 border border-sky-500/30 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-[#1FA9E0] focus:ring-1 focus:ring-[#1FA9E0] transition-all"
              />
              {errors.fullName && (
                <span className="text-[11px] text-rose-400 block">{errors.fullName.message}</span>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-200 block">
                Work Email <span className="text-[#1FA9E0]">*</span>
              </label>
              <input
                {...register("email")}
                type="email"
                placeholder="alex@company.com"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#06173d]/90 border border-sky-500/30 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-[#1FA9E0] focus:ring-1 focus:ring-[#1FA9E0] transition-all"
              />
              {errors.email && (
                <span className="text-[11px] text-rose-400 block">{errors.email.message}</span>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-200 block">
                WhatsApp / Telegram <span className="text-slate-400 text-[10px]">(Optional)</span>
              </label>
              <input
                {...register("phoneOrTelegram")}
                type="text"
                placeholder="+1 555 ... or @handle"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#06173d]/90 border border-sky-500/30 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-[#1FA9E0] focus:ring-1 focus:ring-[#1FA9E0] transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-200 block">
              Special Instructions or Competitor Notes <span className="text-slate-400 text-[10px]">(Optional)</span>
            </label>
            <textarea
              {...register("specialNotes")}
              rows={2}
              placeholder={config.notesPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#06173d]/90 border border-sky-500/30 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-[#1FA9E0] focus:ring-1 focus:ring-[#1FA9E0] transition-all resize-none"
            />
          </div>
        </div>

        {/* Actions & WhatsApp Instant Send */}
        <div className="pt-2 border-t border-sky-500/20 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <ShieldCheck className="w-4 h-4 text-sky-400 flex-shrink-0" />
            <span>Permanent in-content placement • Verified live report</span>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 rounded-full border border-sky-400/60 hover:border-sky-300 text-sky-200 hover:text-white text-xs font-bold uppercase tracking-wider transition-all text-center flex items-center justify-center gap-2 bg-[#06183d]/60 hover:bg-[#0c2859]"
            >
              <MessageSquare className="w-3.5 h-3.5 text-sky-400" />
              <span>WhatsApp Direct</span>
            </a>

            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-[#1FA9E0] to-[#38bdf8] hover:from-[#34bbf0] hover:to-[#7dd3fc] text-slate-950 font-black text-xs uppercase tracking-wider transition-all duration-200 text-center shadow-[0_0_20px_rgba(56,189,248,0.35)] active:scale-95 disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <span>Submit {serviceName} Brief (${selectedTier.price})</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
