"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { OFFICES, SITE_CONFIG, SITEMAP_LINKS } from "@/lib/content";

const COMPLIANCE_BADGES = [
  "ISO 27001:2022",
  "SOC 2 Type II",
  "GDPR & HIPAA",
];

export function FooterSection() {
  return (
    <footer
      id="footer"
      className="relative z-10 border-t border-white/[0.08] bg-[#04060B]/98 pt-16 pb-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Left Brand + Compliance Badges | Right Offices with Real Google Maps */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="lg:col-span-4 flex flex-col justify-between"
          >
            <div>
              <BrandLogo size="md" />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
                Autonomous decision &amp; compliance intelligence for
                document-intensive global enterprises.
              </p>

              {/* Compliance Pills */}
              <div className="mt-5 flex flex-wrap gap-2">
                {COMPLIANCE_BADGES.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-300"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-6 text-xs text-slate-500">
              Inquiries:{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-slate-300 transition hover:text-cyan-300"
              >
                {SITE_CONFIG.email}
              </a>
            </p>
          </motion.div>

          {/* Right Column: OFFICES + 2 Side-by-Side Office Cards with Embedded Google Maps */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="lg:col-span-8"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
              Offices
            </p>

            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {OFFICES.map((office) => (
                <div
                  key={office.country}
                  className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B101D]/85 p-5 transition-colors hover:border-cyan-400/35"
                >
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-cyan-300">
                      {office.country}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-white">
                      {office.building}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {office.street}
                    </p>
                    <p className="text-xs text-slate-400">{office.postal}</p>
                  </div>

                  {/* Actual Embedded Google Map with Dark Theme Integration */}
                  <div className="mt-4">
                    <div className="relative h-36 w-full overflow-hidden rounded-xl border border-white/10 bg-[#060A14]">
                      <iframe
                        title={`${office.city} Office Location Map`}
                        src={office.embedUrl}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="h-full w-full border-0 filter invert-[0.91] hue-rotate-180 contrast-[0.95] brightness-[0.88] saturate-[0.75] transition-all duration-500 hover:invert-0 hover:hue-rotate-0 hover:brightness-100 hover:saturate-100"
                      />
                    </div>

                    <a
                      href={office.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-cyan-300 transition hover:text-cyan-200"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Divider & Centered Sitemap Navigation */}
        <div className="mt-14 border-t border-white/[0.08] pt-8">
          <p className="text-center text-[10px] font-semibold uppercase tracking-[0.26em] text-slate-500">
            Sitemap
          </p>

          <nav
            aria-label="Footer Sitemap"
            className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5"
          >
            {SITEMAP_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs font-medium text-slate-400 transition-colors hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <p className="mt-7 text-center text-[11px] text-slate-500">
            © {new Date().getFullYear()} {SITE_CONFIG.brandName} Inc. All rights
            reserved. Demo showcase experience.
          </p>
        </div>
      </div>
    </footer>
  );
}
