import type { Metadata } from "next";
import OurVision from "@/views/OurVision";

export const metadata: Metadata = {
  title: "Our Vision | 10xGrowth",
  description:
    "Discover 10xGrowth's capabilities, three focus areas, and philosophy for driving innovation and growth. Innovation, Strategy, and Leadership.",
  alternates: { canonical: "https://10xgrowth.com/our-vision" },
  openGraph: {
    url: "https://10xgrowth.com/our-vision",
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
  return <OurVision />;
}
