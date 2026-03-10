import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname, "../../"),
  transpilePackages: [
    "@platform/db",
    "@platform/ui",
    "@platform/auth",
    "@platform/config",
    "@platform/api-contract",
    "@platform/tailwind-config",
  ],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "10xgrowth.com" },
    ],
  },
};

export default nextConfig;
