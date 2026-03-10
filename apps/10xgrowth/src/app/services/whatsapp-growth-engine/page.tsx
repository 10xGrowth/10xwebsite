import type { Metadata } from "next";
import WhatsappGrowthEngine from "@/views/WhatsappGrowthEngine";

export const metadata: Metadata = {
  title: "WhatsApp Growth Engine — Automated Customer Journeys",
  description:
    "Turn WhatsApp into a high-conversion business growth channel with 10xGrowth's automated, personalized customer journeys. Drive engagement, retention, and revenue at scale.",
  alternates: { canonical: "https://10xgrowth.com/services/whatsapp-growth-engine" },
  openGraph: {
    url: "https://10xgrowth.com/services/whatsapp-growth-engine",
    title: "WhatsApp Growth Engine | 10xGrowth",
    description:
      "Turn WhatsApp into a high-conversion growth channel with automated, personalized customer journeys.",
  },
};

export default function Page() {
  return <WhatsappGrowthEngine />;
}
