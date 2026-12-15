import type { NextConfig } from "next";

// Fully static deck: `next build` writes ./out, which Vercel serves with zero config.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
