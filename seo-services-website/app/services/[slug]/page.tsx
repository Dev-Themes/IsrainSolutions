import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  Clock,
  Check,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { serviceDetailsData } from "@/content/service-details";
import { servicesData } from "@/content/services";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site-config";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { ServiceOrderForm } from "@/components/forms/ServiceOrderForm";
import { ReadyToGrowCta } from "@/components/sections/ReadyToGrowCta";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const service = serviceDetailsData[slug];
  if (!service) return {};

  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = serviceDetailsData[slug];

  if (!service) {
    notFound();
  }

  // Schema generation
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.metaDescription,
    provider: {
      "@type": "ProfessionalService",
      name: siteConfig.brandName,
      url: siteConfig.url,
    },
    offers: {
      "@type": "Offer",
      price: service.startingPrice,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: `${siteConfig.url}/services/${service.slug}`,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${siteConfig.url}/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.name,
        item: `${siteConfig.url}/services/${service.slug}`,
      },
    ],
  };

  // 4 concise core standards
  const coreStandards = [
    {
      num: "01",
      title: "Real Manual Outreach",
      desc: "Every placement is pitched directly to active website editors. Zero automated software, zero private networks.",
    },
    {
      num: "02",
      title: "Thematic Relevance",
      desc: "Sites and contextual articles strictly match your niche topic, delivering genuine search authority signals.",
    },
    {
      num: "03",
      title: "In-Content Dofollow",
      desc: "Permanent editorial backlinks woven naturally into new or indexed articles with natural anchor text integration.",
    },
    {
      num: "04",
      title: "Live URL Reporting",
      desc: "Receive an organized spreadsheet upon delivery with live published URLs, Moz DA, Ahrefs DR, and indexation checks.",
    },
  ];

  return (
    <div className="flex flex-col w-full bg-[#00081d]">
      <JsonLd data={[serviceSchema, faqSchema, breadcrumbSchema]} />

      {/* Breadcrumb Navigation */}
      <div className="bg-[#00081d] border-b border-sky-500/15 py-3">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-sky-300/70">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3 h-3 text-sky-500/40" />
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <ChevronRight className="w-3 h-3 text-sky-500/40" />
            <span className="text-white font-medium">{service.name}</span>
          </nav>
        </div>
      </div>

      {/* Minimal Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-sky-500/20 bg-gradient-to-b from-[#00081d] via-[#020b24] to-[#010615]">
        {/* Subtle Ambient Glow */}
        <div className="absolute top-0 left-1/3 -translate-x-1/2 w-[500px] h-[400px] bg-sky-500/10 blur-[140px] pointer-events-none -z-10 rounded-full" />

        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            {/* Minimal Eyebrow */}
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#1FA9E0]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1FA9E0]" />
              <span>LINK BUILDING SERVICES</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.15] text-balance">
              {service.h1}
            </h1>

            {/* Concise Sub-headline */}
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              {service.heroSnippet} Manual publisher outreach with verified metrics and permanent indexation.
            </p>

            {/* Sleek Specs Pill Strip */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#06163b]/90 border border-sky-400/35 text-xs text-sky-200 font-mono">
                <span className="text-slate-400">Starting from</span>
                <strong className="text-white">${service.startingPrice}</strong>
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#06163b]/90 border border-sky-400/35 text-xs text-sky-200 font-mono">
                <Clock className="w-3.5 h-3.5 text-sky-400" />
                <span>{service.deliveryTime}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#06163b]/90 border border-sky-400/35 text-xs text-sky-200 font-mono">
                <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
                <span>DA/DR 30+ Guarantee</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#06163b]/90 border border-sky-400/35 text-xs text-emerald-300 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Permanent Dofollow</span>
              </span>
            </div>

            {/* Rounded Pill CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href="#order-brief"
                className="px-6 py-3 rounded-full bg-[#1FA9E0] hover:bg-[#34bbf0] text-slate-950 font-bold text-xs uppercase tracking-wider transition-all duration-200 text-center shadow-[0_0_20px_rgba(31,169,224,0.35)] active:scale-95 flex items-center justify-center gap-2"
              >
                <span>Order {service.name} →</span>
              </a>

              <a
                href={siteConfig.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-full border border-sky-400/40 hover:border-sky-300 text-sky-200 hover:text-white font-medium text-xs tracking-wide transition-all duration-200 text-center flex items-center justify-center gap-2 bg-[#06183d]/50 hover:bg-[#0c2859]"
              >
                <MessageSquare className="w-3.5 h-3.5 text-sky-400" />
                <span>Discuss on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Standards & What's Included (4 Minimal Cards) */}
      <section className="bg-[#00081d] py-16 lg:py-20 border-b border-sky-500/15">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#1FA9E0]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1FA9E0]" />
              <span>QUALITY STANDARDS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              What every {service.name.toLowerCase()} order includes.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {coreStandards.map((item) => (
              <div
                key={item.num}
                className="p-6 rounded-2xl bg-[#030d26]/80 border border-sky-500/25 hover:border-sky-400/60 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group shadow-sm hover:shadow-[0_0_20px_rgba(31,169,224,0.15)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-sky-400/80 px-2 py-0.5 rounded-md bg-sky-500/10 border border-sky-500/20">
                      {item.num}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400/40 group-hover:bg-[#1FA9E0] transition-colors" />
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-sky-300 transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Designated Service Brief Form */}
      <section id="order-brief" className="bg-[#010615] py-16 lg:py-24 border-b border-sky-500/15">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            
            {/* Left Column: Direct Service Overview */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#1FA9E0]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1FA9E0]" />
                <span>SERVICE INTAKE</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
                Order {service.name.toLowerCase()}.
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Choose your placement tier and specify your target landing page. Our outreach team inspects your niche profile, matches verified publications, and confirms your live delivery timeline.
              </p>

              {/* 3 Minimal Reassurance Rows */}
              <div className="space-y-3 pt-2">
                <div className="p-3.5 rounded-xl bg-[#030d26]/80 border border-sky-500/20 flex items-start gap-3 text-xs text-slate-300">
                  <Clock className="w-4 h-4 text-[#1FA9E0] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Response within 2 to 4 business hours</strong>
                    <span>Direct review from senior link building outreach directors.</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#030d26]/80 border border-sky-500/20 flex items-start gap-3 text-xs text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-[#1FA9E0] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">1-Year Placement Warranty</strong>
                    <span>If any editorial placement drops or changes, we replace it free of charge.</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#030d26]/80 border border-sky-500/20 flex items-start gap-3 text-xs text-slate-300">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Live URL Confirmation</strong>
                    <span>Full spreadsheet report with verified dofollow links and indexation status.</span>
                  </div>
                </div>
              </div>

              <div className="pt-1">
                <a
                  href={siteConfig.contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold text-sky-400 hover:text-sky-300 hover:underline"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Prefer to chat first? Discuss on WhatsApp →</span>
                </a>
              </div>
            </div>

            {/* Right Column: Designated Form */}
            <div className="lg:col-span-7">
              <ServiceOrderForm
                serviceSlug={service.slug}
                serviceName={service.name}
                startingPrice={service.startingPrice}
                deliveryTime={service.deliveryTime}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Minimal FAQ Accordion */}
      <FaqAccordion
        faqs={service.faqs}
        title={`${service.name} Questions.`}
        subtitle="Common questions about our link placement criteria, indexation guarantees, and delivery timelines."
      />

      {/* Minimal Bottom CTA Banner */}
      <ReadyToGrowCta />
    </div>
  );
}
