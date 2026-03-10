import type { Metadata } from "next";
import OurVision from "@/views/OurVision";

export const metadata: Metadata = {
  title: "Our Vision — Innovation, Strategy & Leadership",
  description:
    "Discover 10xGrowth's vision for driving business growth through innovation, strategy, and leadership. Learn about our three focus areas and consulting philosophy.",
  alternates: { canonical: "https://10xgrowth.com/our-vision" },
  openGraph: {
    url: "https://10xgrowth.com/our-vision",
    title: "Our Vision — Innovation, Strategy & Leadership | 10xGrowth",
    description:
      "Discover how 10xGrowth drives business growth through innovation, strategy, and leadership.",
  },
};

export default function Page() {
  return <OurVision />;
}
