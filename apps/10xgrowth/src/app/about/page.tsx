import type { Metadata } from "next";
import About from "@/views/About";

export const metadata: Metadata = {
  title: "About Us | 10xGrowth",
  description:
    "Meet the team behind 10xGrowth — 50+ domain experts helping 200+ clients achieve breakthrough growth through strategy, innovation, and execution.",
  alternates: { canonical: "https://10xgrowth.com/about" },
  openGraph: {
    url: "https://10xgrowth.com/about",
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
  return <About />;
}
