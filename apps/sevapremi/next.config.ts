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
    "@platform/circles",
    "@platform/interviews",
    "@platform/llm",
    "@platform/tailwind-config",
  ],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "sevapremi.com" },
      { protocol: "https", hostname: "*.supabase.co" },
    ],
  },
};

export default nextConfig;
