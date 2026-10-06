import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname, "../../"),
  transpilePackages: [
    "@platform/db",
    "@platform/ui",
    "@platform/auth",
    "@platform/config",
    "@platform/community",
    "@platform/llm",
    "@platform/api-contract",
    "@platform/tailwind-config",
  ],
  async redirects() {
    return [
      { source: "/e31", destination: "/e31-czar-secure-ai-appliance", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "10xgrowth.com" },
      { protocol: "https", hostname: "*.supabase.co" },
    ],
  },
};

export default nextConfig;
