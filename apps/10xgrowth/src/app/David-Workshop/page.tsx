import type { Metadata } from "next";
import davidImage from "@/assets/david.jpeg";
import DavidWorkshop from "@/views/DavidWorkshop";

export const metadata: Metadata = {
  title: "Innovation & AI Leadership Workshops | Prof. David Wittenberg | 10xGrowth",
  description:
    "Design Thinking innovation projects, AI leadership workshops, and keynotes by Prof. David Wittenberg — Chief Innovation Officer at 10xGrowth. Programs from ½ day to 13 weeks.",
  alternates: { canonical: "https://10xgrowth.com/David-Workshop" },
  openGraph: {
    url: "https://10xgrowth.com/David-Workshop",
    title: "Innovation & AI Leadership Workshops | Prof. David Wittenberg | 10xGrowth",
    description:
      "Practical Design Thinking and AI Leadership programs for organizations — projects, workshops, short programs, and keynotes with transparent pricing.",
    images: [
      {
        url: davidImage.src,
        width: davidImage.width,
        height: davidImage.height,
        alt: "Prof. David Wittenberg — Innovation & AI Leadership Programs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Innovation & AI Leadership Workshops | Prof. David Wittenberg | 10xGrowth",
    description:
      "Practical Design Thinking and AI Leadership programs for organizations — projects, workshops, short programs, and keynotes with transparent pricing.",
    images: [davidImage.src],
  },
};

export default function Page() {
  return <DavidWorkshop />;
}
