import type { Metadata } from "next";
import DavidWittenberg from "@/views/DavidWittenberg";

export const metadata: Metadata = {
  title: "Prof. David Wittenberg | Innovation & Growth Strategy at 10xGrowth",
  description:
    "Meet Prof. David Wittenberg, Chief Innovation Officer at 10xGrowth. Globally respected thought leader with 50+ years of experience in Design Thinking, Strategy, and Scaling Organizations.",
  alternates: { canonical: "https://10xgrowth.com/David-Wittenberg" },
  openGraph: {
    url: "https://10xgrowth.com/David-Wittenberg",
    images: [{ url: "https://10xgrowth.com/favicon.png" }],
    type: "profile",
    siteName: "10xGrowth",
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://10xgrowth.com/favicon.png"],
  },
};

export default function Page() {
  return <DavidWittenberg />;
}
