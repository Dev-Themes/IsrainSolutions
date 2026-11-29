import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { servicesData } from "@/content/services";
import { buildMetadata } from "@/lib/seo";
import { ServiceTabs } from "@/components/sections/ServiceTabs";
import { ReadyToGrowCta } from "@/components/sections/ReadyToGrowCta";

export const metadata = buildMetadata({
  title: "Link Building Services & Pricing",
  description:
    "Compare off-page SEO services and backlink packages. Niche guest posts, curated niche edits, off-page packages, and digital PR with transparent pricing.",
  path: "/services",
});

export default function ServicesHubPage() {
  return (
    <div className="flex flex-col w-full bg-[#00081d]">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#00081d] via-[#020b24] to-[#010615] py-14 sm:py-20 border-b border-sky-500/20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#1FA9E0]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1FA9E0]" />
            <span>CORE SERVICES</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Off-Page SEO Services &amp; Authority Placements
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Every service is priced per order. No recurring retainer commitments, no hidden setup fees. Manual outreach on authentic websites.
          </p>
        </div>
      </section>

      {/* Services Tabs Catalog (2x2 Interactive Minimal Grid) */}
      <ServiceTabs />

      {/* Side-by-Side Comparison Matrix */}
      <section className="bg-[#00081d] py-16 lg:py-20 border-b border-sky-500/15">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#1FA9E0]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1FA9E0]" />
              <span>OVERVIEW MATRIX</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Service Comparison
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Quick specs across our core off-page link building products.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-sky-500/20 bg-[#030d26]/80">
            <table className="w-full text-left text-xs text-slate-200 min-w-[650px]">
              <thead className="bg-[#041238] text-[11px] uppercase tracking-wider text-[#1FA9E0] border-b border-sky-500/20">
                <tr>
                  <th className="py-3 px-4 font-bold">Service</th>
                  <th className="py-3 px-4 font-bold">Starting Price</th>
                  <th className="py-3 px-4 font-bold">Domain Metrics</th>
                  <th className="py-3 px-4 font-bold">Content</th>
                  <th className="py-3 px-4 font-bold">Type</th>
                  <th className="py-3 px-4 font-bold">Turnaround</th>
                  <th className="py-3 px-4 font-bold text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sky-500/10">
                {servicesData.map((svc) => (
                  <tr key={svc.id} className="hover:bg-sky-500/5 transition-colors">
                    <td className="py-3 px-4 font-bold text-white">
                      <Link
                        href={`/services/${svc.slug}`}
                        className="hover:text-[#1FA9E0] transition-colors"
                      >
                        {svc.name}
                      </Link>
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-[#1FA9E0]">
                      From ${svc.startingPrice}
                    </td>
                    <td className="py-3 px-4 font-mono text-sky-300/80">
                      {svc.metrics.da} {svc.metrics.dr ? `/ ${svc.metrics.dr}` : ""}
                    </td>
                    <td className="py-3 px-4 text-slate-300">
                      {svc.tab === "content-pr" ? "Original" : "500–700w"}
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-500/30">
                        {svc.metrics.dofollow ? "Dofollow" : "Editorial"}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sky-300/80">{svc.deliveryTime}</td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        href={`/services/${svc.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1FA9E0] hover:underline"
                      >
                        <span>View</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Ready To Start Minimal Banner */}
      <ReadyToGrowCta />
    </div>
  );
}
