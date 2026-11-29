import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  experimental: {
    // Needed because Arabic and English have separate root layouts.
    globalNotFound: true,
  },
};

export default nextConfig;
