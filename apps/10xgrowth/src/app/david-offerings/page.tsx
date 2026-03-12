import type { Metadata } from "next";
import davidImage from "@/assets/david.jpeg";
import OurVision from "@/views/OurVision";

export const metadata: Metadata = {
  title: "David's Offerings | Innovation, Strategy & Leadership",
  description:
    "Explore Prof. David Wittenberg's offerings at 10xGrowth across innovation, strategy, leadership, coaching, training, and project execution.",
  alternates: { canonical: "https://10xgrowth.com/david-offerings" },
  openGraph: {
    url: "https://10xgrowth.com/david-offerings",
    title: "David's Offerings | Innovation, Strategy & Leadership | 10xGrowth",
    description:
      "Explore Prof. David Wittenberg's offerings across innovation, strategy, leadership, coaching, training, and projects.",
    images: [
      {
        url: davidImage.src,
        width: davidImage.width,
        height: davidImage.height,
        alt: "Prof. David Wittenberg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "David's Offerings | Innovation, Strategy & Leadership | 10xGrowth",
    description:
      "Explore Prof. David Wittenberg's offerings across innovation, strategy, leadership, coaching, training, and projects.",
    images: [davidImage.src],
  },
};

export default function Page() {
  return <OurVision />;
}
