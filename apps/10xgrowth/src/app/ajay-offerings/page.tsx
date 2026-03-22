import type { Metadata } from "next";
import ceoImage from "@/assets/ceo.png";
import AjayOfferings from "@/views/AjayOfferings";

export const metadata: Metadata = {
  title: "Ajay's Offerings | Growth Systems, Revenue Strategy & GTM",
  description:
    "Explore Happy Ajay's offerings at 10xGrowth across growth systems, revenue strategy, go-to-market, and execution frameworks — delivered through coaching, training, and projects.",
  alternates: { canonical: "https://10xgrowth.com/ajay-offerings" },
  openGraph: {
    url: "https://10xgrowth.com/ajay-offerings",
    title: "Ajay's Offerings | Growth Systems & Revenue Strategy | 10xGrowth",
    description:
      "Explore Happy Ajay's offerings across growth systems, revenue strategy, go-to-market, and execution frameworks.",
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
    title: "Ajay's Offerings | Growth Systems & Revenue Strategy | 10xGrowth",
    description:
      "Explore Happy Ajay's offerings across growth systems, revenue strategy, go-to-market, and execution frameworks.",
    images: [ceoImage.src],
  },
};

export default function Page() {
  return <AjayOfferings />;
}
