import type { Metadata } from "next";
import About from "@/views/About";

export const metadata: Metadata = {
  title: "About Us | Our Team and Story",
  description:
    "Meet the team behind 10xGrowth: 50+ domain experts helping 200+ clients achieve breakthrough business growth through strategy consulting, innovation frameworks, and execution services.",
  alternates: { canonical: "https://10xgrowth.com/about" },
  openGraph: {
    url: "https://10xgrowth.com/about",
    title: "About 10xGrowth | Our Team and Story",
    description:
      "50+ domain experts helping 200+ clients achieve breakthrough business growth through strategy, innovation, and execution.",
  },
};

export default function Page() {
  return <About />;
}
