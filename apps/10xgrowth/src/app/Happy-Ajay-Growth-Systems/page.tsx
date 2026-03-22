import type { Metadata } from "next";
import ceoImage from "@/assets/ceo.png";
import GrowthSystemsFramework from "@/views/GrowthSystemsFramework";

export const metadata: Metadata = {
  title: "Growth Systems Framework | Happy Ajay",
  description:
    "Explore Happy Ajay's approach to building scalable growth systems, revenue strategy, and go-to-market execution for founders and growth-stage businesses.",
  alternates: { canonical: "https://10xgrowth.com/Happy-Ajay-Growth-Systems" },
  openGraph: {
    url: "https://10xgrowth.com/Happy-Ajay-Growth-Systems",
    title: "Growth Systems Framework | Happy Ajay | 10xGrowth",
    description:
      "Systems Beat Hustle. Explore how Ajay helps founders build scalable growth engines that compound on their own momentum.",
    images: [
      {
        url: ceoImage.src,
        width: ceoImage.width,
        height: ceoImage.height,
        alt: "Happy Ajay",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Growth Systems Framework | Happy Ajay | 10xGrowth",
    description:
      "Systems Beat Hustle. Explore how Ajay helps founders build scalable growth engines that compound on their own momentum.",
    images: [ceoImage.src],
  },
};

export default function Page() {
  return <GrowthSystemsFramework />;
}
