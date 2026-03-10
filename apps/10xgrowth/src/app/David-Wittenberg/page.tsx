import type { Metadata } from "next";
import DavidWittenberg from "@/views/DavidWittenberg";

export const metadata: Metadata = {
  title: "Prof. David Wittenberg — Chief Innovation Officer",
  description:
    "Meet Prof. David Wittenberg, Chief Innovation Officer at 10xGrowth. Globally respected thought leader with 50+ years of experience in Design Thinking, business strategy, and scaling organizations.",
  alternates: { canonical: "https://10xgrowth.com/David-Wittenberg" },
  openGraph: {
    url: "https://10xgrowth.com/David-Wittenberg",
    type: "profile",
    title: "Prof. David Wittenberg — Chief Innovation Officer | 10xGrowth",
    description:
      "Globally respected thought leader with 50+ years of experience in Design Thinking, business strategy, and scaling organizations.",
  },
};

export default function Page() {
  return <DavidWittenberg />;
}
