import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
   images: {
    unoptimized: true,
    remotePatterns: [
      {
        hostname: "*",
      }
    ],
  },
  env: {
    BUILD_YEAR: new Date().getFullYear().toString(),
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
