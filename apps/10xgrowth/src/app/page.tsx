import type { Metadata } from "next";
import Home from "@/views/Home";

export const metadata: Metadata = {
  title: "10xGrowth | B2B Growth & Innovation Consulting",
  description:
    "Where vision meets execution. 10xGrowth helps ambitious businesses scale with strategy, innovation, and execution. 50+ domain experts, 200+ clients served.",
  alternates: { canonical: "https://10xgrowth.com" },
  openGraph: {
    url: "https://10xgrowth.com",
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
  return <Home />;
}
