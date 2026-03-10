import type { Metadata } from "next";
import ContinuousInnovationFramework from "@/views/ContinuousInnovationFramework";

export const metadata: Metadata = {
  title: "Continuous Innovation Framework | 10xGrowth",
  description:
    "Build a culture of continuous innovation with a proven framework adopted by leading organizations. Design Thinking, strategy, and execution at scale.",
  alternates: { canonical: "https://10xgrowth.com/services/continuous-innovation-framework" },
  openGraph: {
    url: "https://10xgrowth.com/services/continuous-innovation-framework",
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
  return <ContinuousInnovationFramework />;
}
