import type { Metadata } from "next";
import karanImage from "@/assets/karan.jpeg";
import KaranOfferings from "@/views/KaranOfferings";

export const metadata: Metadata = {
  title: "Karan's Offerings | Zoho CRM, Zoho One & WhatsApp Automation",
  description:
    "Explore Karan Grover's offerings at 10xGrowth across Zoho CRM, Zoho One Suite, WhatsApp Business automation, and customer engagement systems.",
  alternates: { canonical: "https://10xgrowth.com/karan-offerings" },
  openGraph: {
    url: "https://10xgrowth.com/karan-offerings",
    title: "Karan's Offerings | Zoho & WhatsApp Services | 10xGrowth",
    description:
      "Explore Karan Grover's offerings across Zoho CRM, Zoho One Suite, WhatsApp Business automation, and customer engagement systems.",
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
    title: "Karan's Offerings | Zoho & WhatsApp Services | 10xGrowth",
    description:
      "Explore Karan Grover's offerings across Zoho CRM, Zoho One Suite, WhatsApp Business automation, and customer engagement systems.",
    images: [karanImage.src],
  },
};

export default function Page() {
  return <KaranOfferings />;
}
