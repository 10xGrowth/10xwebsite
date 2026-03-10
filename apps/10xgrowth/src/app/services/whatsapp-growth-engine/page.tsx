import type { Metadata } from "next";
import WhatsappGrowthEngine from "@/views/WhatsappGrowthEngine";

export const metadata: Metadata = {
  title: "WhatsApp Growth Engine | 10xGrowth",
  description:
    "Turn WhatsApp into a high-conversion growth channel with automated, personalized customer journeys. Drive engagement, retention, and revenue.",
  alternates: { canonical: "https://10xgrowth.com/services/whatsapp-growth-engine" },
  openGraph: {
    url: "https://10xgrowth.com/services/whatsapp-growth-engine",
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
  return <WhatsappGrowthEngine />;
}
