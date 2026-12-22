import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: Vercel-friendly and Capacitor-ready (`out/`).
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
