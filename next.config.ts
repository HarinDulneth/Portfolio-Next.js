import type { NextConfig } from "next";
import withSerwistInit from "@serwist/next";

const withSerwist = withSerwistInit({
  swSrc: "app/sw.ts",
  swDest: "public/sw.js",
});

const nextConfig: NextConfig = {
  experimental: {
    // Turbopack's on-disk dev cache (on by default since Next 16.1) brought back an old stylesheet after
    // a restart, so Tailwind classes added while `next dev` was stopped were missing. Builds are unaffected.
    turbopackFileSystemCacheForDev: false,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.jsdelivr.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "huggingface.co",
        pathname: "/**",
      },
    ],
  },
};

export default withSerwist(nextConfig);