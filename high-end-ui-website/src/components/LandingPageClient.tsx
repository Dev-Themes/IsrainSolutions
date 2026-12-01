"use client";

import React, { useState } from "react";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { AmbientBackground } from "./AmbientBackground";
import { IntroAndHeader } from "./IntroAndHeader";
import { HeroSection } from "./HeroSection";
import { ProblemSection } from "./ProblemSection";
import { WhatWeDoSection } from "./WhatWeDoSection";
import { WorkflowSection } from "./WorkflowSection";
import { PillarsSection } from "./PillarsSection";
import { WhoWeHelpSection } from "./WhoWeHelpSection";
import { CtaSection } from "./CtaSection";
import { FooterSection } from "./FooterSection";

export function LandingPageClient() {
  const [introReady, setIntroReady] = useState(false);

  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-[#05070D] text-slate-100 overflow-x-clip">
        {/* Global Interactive Cursor-Repelling Particle & Flooding PDF Background */}
        <AmbientBackground />

        {/* Hand-Convergence Intro Sequence + Docked Sticky Header */}
        <IntroAndHeader onIntroComplete={() => setIntroReady(true)} />

        {/* Main Front-Page Content */}
        <main className="relative z-10">
          <HeroSection introReady={introReady} />
          <ProblemSection />
          <WhatWeDoSection />
          <WorkflowSection />
          <PillarsSection />
          <WhoWeHelpSection />
          <CtaSection />
        </main>

        <FooterSection />
      </div>
    </SmoothScrollProvider>
  );
}
