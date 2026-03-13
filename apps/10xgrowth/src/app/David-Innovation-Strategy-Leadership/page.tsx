import type { Metadata } from "next";
import davidImage from "@/assets/david.jpeg";
import ContinuousInnovationFramework from "@/views/ContinuousInnovationFramework";

export const metadata: Metadata = {
  title: "David Innovation Strategy Leadership | 10xGrowth",
  description:
    "See how Prof. David Wittenberg helps organizations turn insight into innovation, strategy into action, and leadership into measurable results.",
  alternates: { canonical: "https://10xgrowth.com/David-Innovation-Strategy-Leadership" },
  openGraph: {
    url: "https://10xgrowth.com/David-Innovation-Strategy-Leadership",
    title: "David Innovation Strategy Leadership | 10xGrowth",
    description:
      "Prof. David Wittenberg's approach to innovation, strategy, and leadership for organizations that want sharper decisions and stronger execution.",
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
    title: "David Innovation Strategy Leadership | 10xGrowth",
    description:
      "Prof. David Wittenberg's approach to innovation, strategy, and leadership for organizations that want sharper decisions and stronger execution.",
    images: [davidImage.src],
  },
};

export default function Page() {
  return <ContinuousInnovationFramework />;
}
