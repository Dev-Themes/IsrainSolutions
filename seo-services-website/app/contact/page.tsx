import React from "react";
import { siteConfig } from "@/lib/site-config";
import { buildMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/forms/ContactForm";
import { Mail, MessageSquare, Send, MapPin, Clock } from "lucide-react";

export const metadata = buildMetadata({
  title: "Contact Us: WhatsApp, Telegram & Email",
  description:
    "Direct communication channels for our link building agency. Reach out via WhatsApp, Telegram, or submit your project brief.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="flex flex-col w-full py-12 sm:py-20 bg-[#00081d]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#1FA9E0]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1FA9E0]" />
            <span>Direct Communication</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Let’s discuss your search authority goals.
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Send your target URLs, preferred anchors, or custom publisher requirements. Connect directly with our team or submit a campaign brief below.
          </p>
        </div>

        {/* 2-Column Clean Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left: Contact Channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-2xl bg-[#03000B] border border-sky-500/30 space-y-5 shadow-xl">
              <h2 className="text-base font-bold text-white tracking-tight border-b border-sky-500/20 pb-3">
                Official Channels
              </h2>

              <div className="space-y-4 text-xs">
                {/* WhatsApp */}
                <a
                  href={siteConfig.contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3 rounded-xl bg-[#06173d]/70 border border-[#25D366]/30 hover:border-[#25D366] transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#25D366]/15 text-[#25D366] flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <span className="text-[10px] text-sky-300/80 uppercase font-mono block">WhatsApp (Fastest)</span>
                    <strong className="text-xs font-bold text-white group-hover:text-[#25D366] transition-colors">
                      {siteConfig.contact.whatsapp}
                    </strong>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-3.5 p-3 rounded-xl bg-[#06173d]/70 border border-sky-500/25 hover:border-sky-300 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-sky-950/60 text-[#1FA9E0] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-sky-300/80 uppercase font-mono block">Direct Email</span>
                    <strong className="text-xs font-bold text-white group-hover:text-[#1FA9E0] transition-colors">
                      {siteConfig.contact.email}
                    </strong>
                  </div>
                </a>

                {/* Telegram */}
                <a
                  href={siteConfig.contact.telegramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3 rounded-xl bg-[#06173d]/70 border border-sky-500/25 hover:border-sky-400 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-sky-950/60 text-sky-400 flex items-center justify-center flex-shrink-0">
                    <Send className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-sky-300/80 uppercase font-mono block">Telegram</span>
                    <strong className="text-xs font-bold text-white group-hover:text-sky-400 transition-colors">
                      @{siteConfig.contact.telegram}
                    </strong>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-start gap-3.5 p-3 rounded-xl bg-[#06173d]/40 border border-white/10 text-slate-300">
                  <div className="w-10 h-10 rounded-lg bg-white/5 text-[#1FA9E0] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-sky-300/80 uppercase font-mono block">Office Location</span>
                    <span className="text-xs font-medium text-white block">
                      {siteConfig.parentCompany.address.street}, {siteConfig.parentCompany.address.city}, Pakistan
                    </span>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-3.5 p-3 rounded-xl bg-[#06173d]/40 border border-white/10 text-slate-300">
                  <div className="w-10 h-10 rounded-lg bg-white/5 text-sky-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-sky-300/80 uppercase font-mono block">Working Hours</span>
                    <span className="text-xs font-medium text-white block">
                      Monday – Saturday: 9:00 AM – 7:00 PM (PKT)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Simple Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

        </div>

      </div>
    </div>
  );
}
