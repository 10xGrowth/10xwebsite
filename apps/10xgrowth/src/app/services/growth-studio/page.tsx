import type { Metadata } from "next";
import GrowthStudio from "@/views/GrowthStudio";

export const metadata: Metadata = {
  title: "Growth Studio | 10xGrowth",
  description:
    "On-demand access to a full-stack growth studio — strategy, creative, and execution under one roof. Scale faster without scaling headcount.",
  alternates: { canonical: "https://10xgrowth.com/services/growth-studio" },
  openGraph: {
    url: "https://10xgrowth.com/services/growth-studio",
    images: [{ url: "https://10xgrowth.com/favicon.png" }],
    type: "website",
    siteName: "10xGrowth",
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://10xgrowth.com/favicon.png"],
  },
};

export default function Page() {
  return <GrowthStudio />;
}
