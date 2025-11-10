import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    turbopack: false, // Désactive Turbopack
  },
};

export default nextConfig;
