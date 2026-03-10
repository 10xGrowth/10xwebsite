import type { Metadata } from "next";
import PerformanceMarketing from "@/views/PerformanceMarketing";

export const metadata: Metadata = {
  title: "Performance Marketing — Data-Driven Campaigns & Lead Generation",
  description:
    "Drive measurable business growth with 10xGrowth's data-driven performance marketing. SEO, paid media, conversion optimization, and qualified lead generation for maximum ROI.",
  alternates: { canonical: "https://10xgrowth.com/services/performance-marketing" },
  openGraph: {
    url: "https://10xgrowth.com/services/performance-marketing",
    title: "Performance Marketing | 10xGrowth",
    description:
      "Data-driven performance marketing — SEO, paid media, and conversion optimization for measurable ROI.",
  },
};

export default function Page() {
  return <PerformanceMarketing />;
}
