import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "israinsols.com",
      },
      {
        protocol: "https",
        hostname: "offpageseoservices.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/casino-guest-posts",
        destination: "/services/casino-igaming-guest-posts",
        permanent: true,
      },
      {
        source: "/general-guest-post",
        destination: "/services/general-guest-posts",
        permanent: true,
      },
      {
        source: "/guest-posts",
        destination: "/services/niche-guest-posts",
        permanent: true,
      },
      {
        source: "/niche-guest-post",
        destination: "/services/niche-guest-posts",
        permanent: true,
      },
      {
        source: "/niche-edit",
        destination: "/services/niche-edits",
        permanent: true,
      },
      {
        source: "/off-page-seo-backlinks-service",
        destination: "/services/off-page-seo-packages",
        permanent: true,
      },
      {
        source: "/niche-blog-comments",
        destination: "/services/niche-blog-comments",
        permanent: true,
      },
      {
        source: "/press-release",
        destination: "/services/press-releases",
        permanent: true,
      },
      {
        source: "/wikipedia-links",
        destination: "/services/wikipedia-links",
        permanent: true,
      },
      {
        source: "/seo-content-writing-services",
        destination: "/services/seo-content-writing",
        permanent: true,
      },
      {
        source: "/services/seo-content-writing-services",
        destination: "/services/seo-content-writing",
        permanent: true,
      },
      {
        source: "/pbn/:path*",
        destination: "/services/pbn-links",
        permanent: true,
      },
      {
        source: "/pbn",
        destination: "/services/pbn-links",
        permanent: true,
      },
      {
        source: "/contact-us",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/privacy-policy-2",
        destination: "/privacy-policy",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
