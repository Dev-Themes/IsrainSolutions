"use client";

import React from "react";
import { motion } from "framer-motion";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
  assemble?: boolean;
  className?: string;
}

export function BrandLogo({
  size = "md",
  showSubtitle = false,
  assemble = false,
  className = "",
}: BrandLogoProps) {
  const iconSizes = {
    sm: "h-7 w-7",
    md: "h-8 w-8",
    lg: "h-14 w-14 sm:h-16 sm:w-16",
  };

  const textSizes = {
    sm: "text-base sm:text-lg",
    md: "text-lg sm:text-xl",
    lg: "text-2xl sm:text-4xl",
  };

  const liquidEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Geometric Prism-Flow SVG Emblem (unhurried multi-piece assembly) */}
      <motion.div
        initial={
          assemble
            ? { opacity: 0, scale: 0.72, rotate: -18 }
            : false
        }
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.45, ease: liquidEase }}
        className={`relative flex items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 via-indigo-500/20 to-violet-500/20 border border-cyan-400/40 shadow-[0_0_24px_rgba(34,211,238,0.28)] ${iconSizes[size]}`}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[68%] w-[68%] overflow-visible"
          aria-hidden="true"
        >
          {/* Left Outer Hexagon Half */}
          <motion.path
            d="M18 3L5 10.5V25.5L18 33"
            stroke="url(#axiomGrad1)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={
              assemble ? { x: -14, y: -8, opacity: 0, pathLength: 0 } : false
            }
            animate={{ x: 0, y: 0, opacity: 1, pathLength: 1 }}
            transition={{ duration: 1.35, delay: 0.12, ease: liquidEase }}
          />
          {/* Right Outer Hexagon Half */}
          <motion.path
            d="M18 3L31 10.5V25.5L18 33"
            stroke="url(#axiomGrad1)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={
              assemble ? { x: 14, y: 8, opacity: 0, pathLength: 0 } : false
            }
            animate={{ x: 0, y: 0, opacity: 1, pathLength: 1 }}
            transition={{ duration: 1.35, delay: 0.25, ease: liquidEase }}
          />
          {/* Inner Prism Triangle */}
          <motion.path
            d="M18 9L25.5 23H10.5L18 9Z"
            fill="url(#axiomGrad2)"
            fillOpacity="0.25"
            stroke="url(#axiomGrad1)"
            strokeWidth="1.75"
            strokeLinejoin="round"
            initial={
              assemble ? { y: 14, scale: 0.45, opacity: 0 } : false
            }
            animate={{ y: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 1.25, delay: 0.5, ease: liquidEase }}
          />
          {/* Luminous Core Node */}
          <motion.circle
            cx="18"
            cy="18.5"
            r="2.5"
            fill="#22D3EE"
            initial={assemble ? { scale: 0, opacity: 0 } : false}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.85, ease: liquidEase }}
          />
          <defs>
            <linearGradient
              id="axiomGrad1"
              x1="5"
              y1="3"
              x2="31"
              y2="33"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#22D3EE" />
              <stop offset="0.55" stopColor="#818CF8" />
              <stop offset="1" stopColor="#C084FC" />
            </linearGradient>
            <linearGradient
              id="axiomGrad2"
              x1="18"
              y1="9"
              x2="18"
              y2="23"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#22D3EE" />
              <stop offset="1" stopColor="#6366F1" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      <div className="flex flex-col leading-none">
        <div
          className={`flex items-baseline font-bold tracking-tight text-white ${textSizes[size]}`}
        >
          <motion.span
            initial={
              assemble
                ? { opacity: 0, x: -18, y: -6, filter: "blur(6px)" }
                : false
            }
            animate={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.15, delay: 0.48, ease: liquidEase }}
          >
            Axiom
          </motion.span>
          <motion.span
            initial={
              assemble
                ? { opacity: 0, x: 18, y: 6, filter: "blur(6px)" }
                : false
            }
            animate={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.15, delay: 0.65, ease: liquidEase }}
            className="bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent"
          >
            Flow
          </motion.span>
        </div>
        {showSubtitle && (
          <motion.span
            initial={assemble ? { opacity: 0, y: 8 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.95, ease: liquidEase }}
            className="mt-1.5 text-[10px] sm:text-xs font-medium uppercase tracking-[0.26em] text-cyan-300/80"
          >
            Verifiable Intelligence
          </motion.span>
        )}
      </div>
    </div>
  );
}
