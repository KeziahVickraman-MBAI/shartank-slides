import type { NextConfig } from "next";

// Fully static deck: `next build` writes ./out, which Vercel serves with zero config.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // Hide the idle dev badge: it sits on top of the "Start" button during local rehearsals.
  devIndicators: false,
};

export default nextConfig;
