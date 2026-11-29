import React from "react";
import { buildMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { ServiceTabs } from "@/components/sections/ServiceTabs";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { PricingSection } from "@/components/sections/PricingSection";
import { ContactBriefSection } from "@/components/sections/ContactBriefSection";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { ReadyToGrowCta } from "@/components/sections/ReadyToGrowCta";

const homeFaqs = [
  {
    question: "Which link building service should I order first?",
    answer:
      "Most clients start with a Niche Guest Post or Niche Edit. If you have an established page that already ranks on page 2 or 3 of Google, a Niche Edit in an already-indexed, ranking article gives fast relevance. If you are ranking a newer page or need fresh topical authority, Niche Guest Posts are ideal. You can also send your URL on WhatsApp for a personalized recommendation.",
  },
  {
    question: "Are all backlinks permanent and contextual dofollow?",
    answer:
      "Yes. Every link we secure is permanently placed inside the editorial body copy of a real website. We verify dofollow attribution on live delivery. If a link drops or the article is removed within 12 months, we replace it free of charge on an equal or higher authority publication.",
  },
  {
    question: "Do you have guest posts for casino, betting, or iGaming sites?",
    answer:
      "Yes. We maintain a vetted list of publishers that explicitly accept casino, sports betting, crypto, and iGaming content. Because general mainstream sites often restrict gambling content, we price casino guest posts separately starting from $30.",
  },
  {
    question: "Will these backlinks help my domain show up in ChatGPT and Google AI Overviews?",
    answer:
      "Generative AI engines (ChatGPT, Perplexity, Gemini, Google AI Overviews) synthesize answers by indexing and citing credible, high-authority web publications. Having contextual brand mentions and editorial links across reputable industry sites provides the entity proof AI engines require to select your brand as a source.",
  },
  {
    question: "How do you deliver and report live placements?",
    answer:
      "Every completed order comes with a detailed live spreadsheet report including direct live article URLs, domain authority metrics, target anchor text verification, and indexing confirmation.",
  },
  {
    question: "Can I choose my target keywords and anchor text?",
    answer:
      "Yes. You specify the target URLs and preferred anchor text. Our team reviews your anchor distribution to ensure natural variety (branded, topical partial match, and exact match) so your backlink profile remains compliant with Google Search essentials.",
  },
  {
    question: "What information do you need to get started?",
    answer:
      "All we need is your target landing page URL and your preferred keywords or target anchor phrases. If you're not sure which anchors to target, our link building team will analyze your existing backlink profile free of charge and recommend a safe, high-impact distribution.",
  },
];

export const metadata = buildMetadata({
  title: "Link Building Services on Real Websites in Your Niche",
  description:
    "Manual outreach guest posts, curated niche edits, and off-page SEO packages on DA 30+ sites with 5k+ traffic. Live URL reporting on every order.",
  path: "/",
});

export default function HomePage() {
  return (
    <div className="flex flex-col w-full bg-[#00081d]">
      {/* 1. Hero Section (Minimalist agency style with live placement flow) */}
      <Hero />

      {/* 2. Interactive Services Tabs (Reference website layout) */}
      <ServiceTabs />

      {/* 3. Why Choose Us: Built on trust. Driven by expertise. */}
      <WhyChooseUs />

      {/* 4. Curated Guest Post Packages (Pricing) */}
      <PricingSection />

      {/* 5. Frequently Asked Questions Accordion (Reference layout) */}
      <FaqAccordion
        faqs={homeFaqs}
        eyebrow="GOOD QUESTIONS"
        title="Before we get started."
        subtitle="A few helpful answers about working together and what to expect."
      />

      {/* 6. Interactive Brief Submission */}
      <ContactBriefSection />

      {/* 7. Closing High-Impact Call to Action */}
      <ReadyToGrowCta />
    </div>
  );
}
