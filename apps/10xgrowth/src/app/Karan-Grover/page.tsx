import type { Metadata } from "next";
import KaranGrover from "@/views/KaranGrover";
import karanImage from "@/assets/karan.jpeg";

export const metadata: Metadata = {
  title: "Karan Grover | Zoho & WhatsApp Automation Expert",
  description:
    "Meet Karan Grover, Zoho and WhatsApp automation specialist at 10xGrowth. Full-range Zoho One implementation and WhatsApp Business API services for scaling businesses.",
  alternates: { canonical: "https://10xgrowth.com/Karan-Grover" },
  openGraph: {
    url: "https://10xgrowth.com/Karan-Grover",
    type: "profile",
    title: "Karan Grover | Zoho & WhatsApp Expert | 10xGrowth",
    description:
      "Full-range Zoho implementation and WhatsApp Business API automation for scaling businesses. CRM, Zoho One, and customer engagement systems.",
    images: [
      {
        url: karanImage.src,
        width: karanImage.width,
        height: karanImage.height,
        alt: "Karan Grover",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Karan Grover | Zoho & WhatsApp Expert | 10xGrowth",
    description:
      "Full-range Zoho implementation and WhatsApp Business API automation for scaling businesses.",
    images: [karanImage.src],
  },
};

export default function Page() {
  return <KaranGrover />;
}
