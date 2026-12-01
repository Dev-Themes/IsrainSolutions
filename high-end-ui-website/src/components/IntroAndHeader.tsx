"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { NAV_LINKS } from "@/lib/content";

type IntroPhase = "hands" | "handsFade" | "logoForming" | "docking" | "ready";

interface IntroAndHeaderProps {
  onIntroComplete?: () => void;
}

interface GlitterSpark {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  size: number;
  color: string;
}

const GLITTER_COLORS = ["#22D3EE", "#38BDF8", "#818CF8", "#C084FC"];

function NavLinkWithGlitter({
  label,
  href,
}: {
  label: string;
  href: string;
}) {
  const [sparks, setSparks] = useState<GlitterSpark[]>([]);
  const [hovered, setHovered] = useState(false);
  const nextIdRef = useRef(0);

  // Continuously emit subtle glittering bubbles while link stays hovered
  useEffect(() => {
    if (!hovered) return;

    const emitBatch = (count: number) => {
      const now = Date.now();
      const batch: GlitterSpark[] = Array.from({ length: count }, (_, i) => {
        nextIdRef.current += 1;
        return {
          id: now + nextIdRef.current + i,
          x: 10 + Math.random() * 80,
          y: 30 + Math.random() * 55,
          dx: (Math.random() - 0.5) * 28,
          dy: -(12 + Math.random() * 20),
          size: 2.2 + Math.random() * 2.2,
          color:
            GLITTER_COLORS[
              (nextIdRef.current + i) % GLITTER_COLORS.length
            ],
        };
      });
      setSparks((prev) => [...prev.slice(-10), ...batch]);
    };

    emitBatch(4);
    const intervalId = window.setInterval(() => {
      emitBatch(2);
    }, 280);

    return () => window.clearInterval(intervalId);
  }, [hovered]);

  // Smoothly prune sparks after unhover exit completes
  useEffect(() => {
    if (hovered || sparks.length === 0) return;
    const t = window.setTimeout(() => {
      setSparks([]);
    }, 850);
    return () => window.clearTimeout(t);
  }, [hovered, sparks.length]);

  return (
    <a
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative inline-flex items-center py-1.5 text-sm font-medium transition-colors duration-500 ease-out ${
        hovered ? "text-cyan-300" : "text-slate-300/90"
      }`}
    >
      <span className="relative z-10">{label}</span>

      {/* Smooth In & Out Glowing Bottom Thread */}
      <motion.span
        initial={false}
        animate={{
          scaleX: hovered ? 1 : 0,
          opacity: hovered ? 1 : 0,
        }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-center rounded-full bg-gradient-to-r from-cyan-400/0 via-cyan-300 to-indigo-400/0 shadow-[0_0_10px_rgba(34,211,238,0.65)]"
      />

      {/* Continuous Subtle Theme-Colored Glittering Bubbles with Smooth Exit */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-visible"
      >
        <AnimatePresence>
          {hovered &&
            sparks.map((spark) => (
              <motion.span
                key={spark.id}
                initial={{
                  left: `${spark.x}%`,
                  top: `${spark.y}%`,
                  opacity: 0,
                  scale: 0.25,
                }}
                animate={{
                  x: spark.dx,
                  y: spark.dy,
                  opacity: [0, 0.9, 0.65, 0],
                  scale: [0.4, 1.15, 0.9, 0.3],
                }}
                exit={{
                  opacity: 0,
                  scale: 0.2,
                  transition: { duration: 0.55, ease: "easeOut" },
                }}
                transition={{
                  duration: 1.25,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{
                  width: spark.size,
                  height: spark.size,
                  backgroundColor: spark.color,
                  boxShadow: `0 0 8px ${spark.color}`,
                }}
                className="absolute rounded-full"
              />
            ))}
        </AnimatePresence>
      </span>
    </a>
  );
}

export function IntroAndHeader({ onIntroComplete }: IntroAndHeaderProps) {
  const [phase, setPhase] = useState<IntroPhase>("hands");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setPhase("ready");
      onIntroComplete?.();
      return;
    }

    // Slow, cinematic, unhurried intro cadence:
    // 0 -> 2.75s: Hands glide smoothly inward & hold poised
    // 2.75s -> 3.85s: Hands dissolve gracefully to pure black
    // 3.85s -> 6.35s: Logo pieces smoothly assemble into the AxiomFlow mark
    // 6.35s -> 8.05s: Assembled logo glides naturally to the Header while stage clears
    setPhase("hands");
    const t1 = window.setTimeout(() => setPhase("handsFade"), 2750);
    const t2 = window.setTimeout(() => setPhase("logoForming"), 3850);
    const t3 = window.setTimeout(() => setPhase("docking"), 6350);
    const t4 = window.setTimeout(() => {
      setPhase("ready");
      onIntroComplete?.();
    }, 8050);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (
      phase === "hands" ||
      phase === "handsFade" ||
      phase === "logoForming"
    ) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  const handleSkip = () => {
    setPhase("docking");
    window.setTimeout(() => {
      setPhase("ready");
      onIntroComplete?.();
    }, 1050);
  };

  const showOverlay = phase !== "ready";
  const showHands = phase === "hands";
  const isLogoCentered = phase === "logoForming";
  const isLogoInHeader = phase === "docking" || phase === "ready";

  return (
    <LayoutGroup>
      {/* Persistent Fixed Header */}
      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-all duration-700 ${
          phase === "ready"
            ? "opacity-100 pointer-events-auto"
            : "opacity-100 pointer-events-none"
        }`}
      >
        <div
          className={`transition-all duration-700 ${
            scrolled && phase === "ready"
              ? "border-b border-white/[0.08] bg-[#05070D]/90 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
              : phase === "ready"
              ? "border-b border-white/[0.04] bg-[#05070D]/65 backdrop-blur-sm"
              : "border-b border-transparent bg-transparent"
          }`}
        >
          <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            {/* Header Logo Destination */}
            <a
              href="#top"
              aria-label="AxiomFlow Home"
              className="relative flex items-center min-w-[140px] h-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
            >
              {isLogoInHeader && (
                <motion.div
                  layoutId="axiomflow-brand-logo"
                  transition={{
                    type: "spring",
                    stiffness: 28,
                    damping: 14,
                    mass: 1.5,
                  }}
                >
                  <BrandLogo size="md" />
                </motion.div>
              )}
            </a>

            {/* Desktop Nav with Continuous Glitter Bubbles & Smooth In/Out Hover */}
            <motion.nav
              initial={false}
              animate={{
                opacity: phase === "ready" ? 1 : 0,
                y: phase === "ready" ? 0 : -10,
              }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:flex items-center gap-7"
              aria-label="Primary Navigation"
            >
              {NAV_LINKS.map((link) => (
                <NavLinkWithGlitter
                  key={link.href}
                  label={link.label}
                  href={link.href}
                />
              ))}
            </motion.nav>

            {/* Right Actions */}
            <motion.div
              initial={false}
              animate={{
                opacity: phase === "ready" ? 1 : 0,
                y: phase === "ready" ? 0 : -10,
              }}
              transition={{
                duration: 0.85,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex items-center gap-2 sm:gap-3"
            >
              <a
                href="#cta"
                className="group relative hidden sm:inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-cyan-400/40 bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-violet-500/20 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-[0_0_25px_rgba(34,211,238,0.18)] transition-all duration-500 hover:border-cyan-300/70 hover:shadow-[0_0_32px_rgba(34,211,238,0.34)]"
              >
                <span className="relative z-10">Request Briefing</span>
                <ArrowUpRight className="relative z-10 h-4 w-4 text-cyan-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Mobile Hamburger */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                className="inline-flex lg:hidden items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] p-2 text-slate-200 transition hover:border-cyan-400/40"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </motion.div>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && phase === "ready" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden overflow-hidden border-b border-white/10 bg-[#05070D]/95 backdrop-blur-2xl"
            >
              <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 transition duration-300 hover:bg-white/[0.06] hover:text-cyan-300"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mt-2 pt-2 border-t border-white/10">
                  <a
                    href="#cta"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex w-full items-center justify-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/20 px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    Request Briefing
                    <ArrowUpRight className="h-4 w-4 text-cyan-300" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Fullscreen Hand-Convergence -> Fade Black -> Assembling Logo Stage */}
      <AnimatePresence>
        {showOverlay && (
          <motion.div
            key="intro-stage"
            initial={{ opacity: 1 }}
            animate={{
              opacity: phase === "docking" ? 0 : 1,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.45, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black ${
              phase === "docking" ? "pointer-events-none" : ""
            }`}
          >
            {/* Ambient radial halo during logo formation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.65 }}
              animate={{
                opacity: phase === "logoForming" ? 0.85 : 0,
                scale: phase === "logoForming" ? 1.15 : 0.75,
              }}
              transition={{ duration: 1.15, ease: "easeOut" }}
              className="pointer-events-none absolute h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-gradient-to-tr from-cyan-500/20 via-indigo-500/18 to-violet-500/15 blur-[100px]"
            />

            {/* Left Human Hand sliding smoothly from left, then fading smoothly to black */}
            <motion.div
              initial={{ x: "-108%", opacity: 0 }}
              animate={{
                x: showHands ? "0%" : "-16%",
                opacity: showHands ? 1 : 0,
              }}
              transition={{
                duration: showHands ? 1.75 : 1.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="pointer-events-none absolute left-0 top-[30%] sm:top-1/2 -translate-y-1/2 w-[74vw] sm:w-[46vw] md:w-[43vw] max-w-[680px]"
            >
              <img
                src="/images/hand-left.jpg"
                alt="Human hand reaching from the left"
                className="w-full h-auto object-contain mix-blend-screen brightness-110 contrast-[1.35] select-none"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 84% 78% at 42% 50%, black 48%, transparent 95%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 84% 78% at 42% 50%, black 48%, transparent 95%)",
                }}
              />
            </motion.div>

            {/* Right Robotic AI Hand sliding smoothly from right, then fading smoothly to black */}
            <motion.div
              initial={{ x: "108%", opacity: 0 }}
              animate={{
                x: showHands ? "0%" : "16%",
                opacity: showHands ? 1 : 0,
              }}
              transition={{
                duration: showHands ? 1.75 : 1.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="pointer-events-none absolute right-0 top-[70%] sm:top-1/2 -translate-y-1/2 w-[74vw] sm:w-[46vw] md:w-[43vw] max-w-[680px]"
            >
              <img
                src="/images/hand-right.jpg"
                alt="Robotic AI hand reaching from the right"
                className="w-full h-auto object-contain mix-blend-screen brightness-110 contrast-[1.35] select-none"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 84% 78% at 58% 50%, black 48%, transparent 95%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 84% 78% at 58% 50%, black 48%, transparent 95%)",
                }}
              />
            </motion.div>

            {/* Sole Assembling Logo on Black Screen, then glides smoothly to Header */}
            <div className="relative z-10 flex flex-col items-center justify-center px-4">
              {isLogoCentered && (
                <motion.div
                  layoutId="axiomflow-brand-logo"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 1.0,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative rounded-2xl border border-cyan-400/25 bg-black/85 px-6 py-4 sm:px-8 sm:py-5 shadow-[0_0_70px_rgba(34,211,238,0.24)] will-change-transform"
                >
                  {[
                    { x: -75, y: -44, color: "#22D3EE", delay: 0.08 },
                    { x: 78, y: -40, color: "#818CF8", delay: 0.18 },
                    { x: -68, y: 46, color: "#C084FC", delay: 0.28 },
                    { x: 72, y: 42, color: "#22D3EE", delay: 0.38 },
                  ].map((p, idx) => (
                    <motion.span
                      key={idx}
                      aria-hidden="true"
                      initial={{ x: p.x, y: p.y, opacity: 0.95, scale: 1.4 }}
                      animate={{ x: 0, y: 0, opacity: 0, scale: 0.3 }}
                      transition={{
                        duration: 1.25,
                        delay: p.delay,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{
                        backgroundColor: p.color,
                        boxShadow: `0 0 12px ${p.color}`,
                      }}
                      className="pointer-events-none absolute left-1/2 top-1/2 h-2 w-2 rounded-full"
                    />
                  ))}

                  <BrandLogo size="lg" showSubtitle assemble />
                </motion.div>
              )}
            </div>

            {/* Subtle Skip Intro Pill */}
            {(phase === "hands" ||
              phase === "handsFade" ||
              phase === "logoForming") && (
              <motion.button
                type="button"
                onClick={handleSkip}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                whileHover={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
                className="absolute bottom-6 right-6 z-20 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-md transition duration-300 hover:border-cyan-400/50 hover:text-white"
              >
                Skip Intro →
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
