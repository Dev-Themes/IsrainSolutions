"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavServiceItem {
  label: string;
  href: string;
}

const serviceMenuItems: NavServiceItem[] = [
  { label: "Guest Post Outreach", href: "/services/niche-guest-posts" },
  { label: "Curated Niche Edits", href: "/services/niche-edits" },
  { label: "Off-Page SEO Packages", href: "/services/off-page-seo-packages" },
  { label: "Digital PR & Citations", href: "/services/press-releases" },
  { label: "SEO Content Writing", href: "/services/seo-content-writing" },
];

export const Header: React.FC = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  const isServicesActive = Boolean(pathname?.startsWith("/services"));

  return (
    <header className="sticky top-0 z-50 w-full bg-[#020817] border-b border-sky-500/20">
      <div className="max-w-[1280px] mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center flex-shrink-0"
          >
            <div className="relative h-[32px] sm:h-[37px] w-[138px] sm:w-[160px]">
              <Image
                src="/brand/israin-wordmark-1024x244.webp"
                alt="Israin Solutions"
                fill
                sizes="(max-width: 640px) 140px, 160px"
                priority
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-6">
            <Link
              href="/"
              className={cn(
                "text-xs font-semibold uppercase tracking-wider transition-colors",
                pathname === "/" ? "text-[#1FA9E0]" : "text-white/90 hover:text-[#1FA9E0]"
              )}
            >
              Home
            </Link>

            {/* Desktop Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesOpen(!servicesOpen)}
                aria-expanded={servicesOpen}
                className={cn(
                  "flex items-center gap-1 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer",
                  isServicesActive ? "text-[#1FA9E0]" : "text-white/90 hover:text-[#1FA9E0]"
                )}
              >
                <span>Services</span>
                <ChevronDown
                  className={cn(
                    "w-3.5 h-3.5 transition-transform duration-200",
                    servicesOpen ? "rotate-180 text-[#1FA9E0]" : ""
                  )}
                />
              </button>

              {/* Clean Single-Level Dropdown */}
              <div
                className={cn(
                  "absolute top-full left-0 w-[220px] pt-2 transition-all duration-150 z-50",
                  servicesOpen
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-1 pointer-events-none"
                )}
              >
                <div className="bg-[#030d26] border border-sky-400/35 rounded-xl py-2 px-1.5 shadow-2xl space-y-0.5">
                  {serviceMenuItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "block px-3 py-2 rounded-lg text-xs font-semibold transition-colors",
                        pathname === item.href
                          ? "bg-sky-500/15 text-[#1FA9E0]"
                          : "text-slate-200 hover:text-white hover:bg-sky-500/10"
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <div className="pt-1.5 mt-1 border-t border-sky-500/20">
                    <Link
                      href="/services"
                      className="block px-3 py-1.5 rounded-lg text-xs font-bold text-[#1FA9E0] hover:text-white hover:bg-sky-500/15 transition-all"
                    >
                      All Services →
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/guest-post-sites"
              className={cn(
                "text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap",
                pathname === "/guest-post-sites"
                  ? "text-[#1FA9E0]"
                  : "text-white/90 hover:text-[#1FA9E0]"
              )}
            >
              Guest Post Sites
            </Link>

            <Link
              href="/link-insertion-sites"
              className={cn(
                "text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap",
                pathname === "/link-insertion-sites"
                  ? "text-[#1FA9E0]"
                  : "text-white/90 hover:text-[#1FA9E0]"
              )}
            >
              Link Insertion Sites
            </Link>

            <Link
              href="/contact"
              className={cn(
                "text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap",
                pathname === "/contact"
                  ? "text-[#1FA9E0]"
                  : "text-white/90 hover:text-[#1FA9E0]"
              )}
            >
              Contact
            </Link>
          </nav>

          {/* Right Action & Hamburger */}
          <div className="flex items-center gap-2.5 sm:gap-3 flex-shrink-0">
            <Link
              href="/order"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#1FA9E0] bg-[#1FA9E0]/15 hover:bg-[#1FA9E0] hover:text-slate-950 text-xs font-bold text-white transition-all whitespace-nowrap"
            >
              <span>Order links</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 text-white hover:text-[#1FA9E0] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Pure, Simple Mobile Navigation with Buttery Smooth Top-to-Bottom Transition */}
      <div
        className={cn(
          "lg:hidden grid transition-all duration-300 ease-in-out bg-[#020817] border-sky-500/20",
          mobileMenuOpen
            ? "grid-rows-[1fr] opacity-100 border-t"
            : "grid-rows-[0fr] opacity-0 border-t-0 pointer-events-none"
        )}
      >
        <div className="overflow-hidden">
          <div
            className={cn(
              "px-4 sm:px-6 py-4 max-h-[calc(100dvh-64px)] overflow-y-auto transition-all duration-300 ease-out",
              mobileMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
            )}
          >
            <nav className="flex flex-col text-sm divide-y divide-white/10">
              {/* 1. Home */}
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "py-3 font-medium transition-colors",
                  pathname === "/" ? "text-[#1FA9E0]" : "text-white hover:text-[#1FA9E0]"
                )}
              >
                Home
              </Link>

              {/* 2. Services Dropdown Toggle */}
              <div className="py-2">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="w-full py-1.5 flex items-center justify-between font-medium text-white hover:text-[#1FA9E0] transition-colors cursor-pointer"
                >
                  <span className={cn(isServicesActive && "text-[#1FA9E0]")}>Services</span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 text-sky-400 transition-transform duration-200",
                      mobileServicesOpen ? "rotate-180" : ""
                    )}
                  />
                </button>

                {/* Services Sub-links with Smooth Top-to-Bottom Slide */}
                <div
                  className={cn(
                    "grid transition-all duration-200 ease-in-out",
                    mobileServicesOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0 pointer-events-none"
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="pl-3 pt-2 pb-2 space-y-2 text-xs text-slate-300">
                      {serviceMenuItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={cn(
                            "block py-1 transition-colors",
                            pathname === item.href
                              ? "text-[#1FA9E0] font-bold"
                              : "hover:text-[#1FA9E0]"
                          )}
                        >
                          {item.label}
                        </Link>
                      ))}

                      <Link
                        href="/services"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block pt-1.5 text-[#1FA9E0] font-bold hover:underline"
                      >
                        View all services &amp; pricing →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Guest Post Sites */}
              <Link
                href="/guest-post-sites"
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "py-3 font-medium transition-colors",
                  pathname === "/guest-post-sites"
                    ? "text-[#1FA9E0]"
                    : "text-white hover:text-[#1FA9E0]"
                )}
              >
                Guest Post Sites
              </Link>

              {/* 4. Link Insertion Sites */}
              <Link
                href="/link-insertion-sites"
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "py-3 font-medium transition-colors",
                  pathname === "/link-insertion-sites"
                    ? "text-[#1FA9E0]"
                    : "text-white hover:text-[#1FA9E0]"
                )}
              >
                Link Insertion Sites
              </Link>

              {/* 5. Contact */}
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "py-3 font-medium transition-colors",
                  pathname === "/contact"
                    ? "text-[#1FA9E0]"
                    : "text-white hover:text-[#1FA9E0]"
                )}
              >
                Contact
              </Link>

              {/* Order Links CTA Button */}
              <div className="pt-4 pb-2">
                <Link
                  href="/order"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3 rounded-lg bg-[#1FA9E0] hover:bg-[#34bbf0] text-slate-950 font-bold text-xs uppercase tracking-wider text-center block transition-all shadow-[0_0_15px_rgba(31,169,224,0.3)] active:scale-95"
                >
                  Order links now →
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};
