import type { Metadata } from "next";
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
  },
};

export default function Page() {
  return <OurVision />;
}
