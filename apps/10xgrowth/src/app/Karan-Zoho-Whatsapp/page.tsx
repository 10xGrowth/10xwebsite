import type { Metadata } from "next";
import karanImage from "@/assets/karan.jpeg";
import ZohoWhatsappFramework from "@/views/ZohoWhatsappFramework";

export const metadata: Metadata = {
  title: "Zoho & WhatsApp Framework | Karan Grover",
  description:
    "Explore Karan Grover's approach to Zoho implementation and WhatsApp Business automation — helping businesses replace fragmented tools with one connected operating system.",
  alternates: { canonical: "https://10xgrowth.com/Karan-Zoho-Whatsapp" },
  openGraph: {
    url: "https://10xgrowth.com/Karan-Zoho-Whatsapp",
    title: "Zoho & WhatsApp Framework | Karan Grover | 10xGrowth",
    description:
      "Automate the Chaos. Learn how Karan builds connected Zoho and WhatsApp systems that replace fragmented tools and manual work.",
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
    title: "Zoho & WhatsApp Framework | Karan Grover | 10xGrowth",
    description:
      "Automate the Chaos. Learn how Karan builds connected Zoho and WhatsApp systems that replace fragmented tools and manual work.",
    images: [karanImage.src],
  },
};

export default function Page() {
  return <ZohoWhatsappFramework />;
}
