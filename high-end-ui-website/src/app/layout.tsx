import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/content";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const resolvedSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || SITE_CONFIG.url;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#05070D",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(resolvedSiteUrl),
  applicationName: SITE_CONFIG.brandName,
  category: "Enterprise AI Software",
  title: {
    default: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "AxiomFlow",
    "Enterprise Compliance AI",
    "Contract Intelligence",
    "Document Provenance",
    "Autonomous Risk Intelligence",
    "Verifiable AI Pipeline",
    "Regulatory Filings Analysis",
  ],
  authors: [{ name: "AxiomFlow Inc.", url: resolvedSiteUrl }],
  creator: "AxiomFlow Inc.",
  publisher: "AxiomFlow Inc.",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: resolvedSiteUrl,
    siteName: SITE_CONFIG.brandName,
    title: `${SITE_CONFIG.brandName} — Autonomous Risk, Compliance & Contract Intelligence`,
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1376,
        height: 768,
        type: "image/jpeg",
        alt: "AxiomFlow — Autonomous Risk, Compliance & Contract Intelligence Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brandName} — Verifiable Enterprise AI`,
    description: SITE_CONFIG.description,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: SITE_CONFIG.brandName,
        url: resolvedSiteUrl,
        logo: `${resolvedSiteUrl}/og-image.jpg`,
        description: SITE_CONFIG.description,
      },
      {
        "@type": "WebSite",
        name: SITE_CONFIG.brandName,
        url: resolvedSiteUrl,
        description: SITE_CONFIG.description,
      },
      {
        "@type": "SoftwareApplication",
        name: `${SITE_CONFIG.brandName} Core`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Cloud, Hybrid, Sovereign VPC",
        description: SITE_CONFIG.description,
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#05070D] text-slate-100 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
