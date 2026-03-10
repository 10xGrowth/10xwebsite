import type { Metadata } from "next";
import PerformanceMarketing from "@/views/PerformanceMarketing";

export const metadata: Metadata = {
  title: "Performance Marketing | 10xGrowth",
  description:
    "Data-driven performance marketing campaigns that generate qualified leads and measurable ROI. SEO, paid media, and conversion optimization.",
  alternates: { canonical: "https://10xgrowth.com/services/performance-marketing" },
  openGraph: {
    url: "https://10xgrowth.com/services/performance-marketing",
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
  return <PerformanceMarketing />;
}
