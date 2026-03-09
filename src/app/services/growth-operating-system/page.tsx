import type { Metadata } from "next";
import GrowthOperatingSystem from "@/views/GrowthOperatingSystem";

export const metadata: Metadata = {
  title: "Growth Operating System | 10xGrowth",
  description:
    "A structured system to architect predictable, scalable growth across your entire organization. Strategy, execution, and measurement in one framework.",
  alternates: { canonical: "https://10xgrowth.com/services/growth-operating-system" },
  openGraph: {
    url: "https://10xgrowth.com/services/growth-operating-system",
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
  return <GrowthOperatingSystem />;
}
