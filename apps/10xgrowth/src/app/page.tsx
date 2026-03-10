import type { Metadata } from "next";
import Home from "@/views/Home";

export const metadata: Metadata = {
  title: "10xGrowth | Business Growth Acceleration, Consulting & Execution Services",
  description:
    "Where vision meets execution. 10xGrowth accelerates business growth through strategy consulting, innovation frameworks, and hands-on execution. 50+ domain experts, 200+ clients served.",
  alternates: { canonical: "https://10xgrowth.com" },
  openGraph: {
    url: "https://10xgrowth.com",
    title: "10xGrowth | Business Growth Acceleration, Consulting & Execution Services",
    description:
      "Accelerate your business growth with strategy, innovation, and execution. 50+ domain experts, 200+ clients served.",
  },
};

export default function Page() {
  return <Home />;
}
