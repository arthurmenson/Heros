import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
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
