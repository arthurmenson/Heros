import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // Required for the wlv5 footer wordmark + same-molecules wordmark, which
    // are served as SVG from the Strapi Cloud CDN. Next.js blocks remote
    // SVGs through next/image by default (XSS hardening); we trust our own
    // Strapi instance, so we opt in here. CSP keeps the served SVG sandboxed.
    dangerouslyAllowSVG: true,
    contentSecurityPolicy:
      "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "heros-core.onrender.com",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "honorable-action-cc81d924ff.media.strapiapp.com",
        pathname: "/**",
      }
    ],
  },
};

export default nextConfig;
