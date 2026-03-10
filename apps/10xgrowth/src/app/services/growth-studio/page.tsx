import type { Metadata } from "next";
import GrowthStudio from "@/views/GrowthStudio";

export const metadata: Metadata = {
  title: "Growth Studio — Full-Stack Strategy, Creative & Execution",
  description:
    "On-demand access to 10xGrowth's full-stack growth studio — business strategy, creative services, and execution under one roof. Scale your business faster without scaling headcount.",
  alternates: { canonical: "https://10xgrowth.com/services/growth-studio" },
  openGraph: {
    url: "https://10xgrowth.com/services/growth-studio",
    title: "Growth Studio | 10xGrowth",
    description:
      "Full-stack growth studio — strategy, creative, and execution under one roof. Scale faster without scaling headcount.",
  },
};

export default function Page() {
  return <GrowthStudio />;
}
