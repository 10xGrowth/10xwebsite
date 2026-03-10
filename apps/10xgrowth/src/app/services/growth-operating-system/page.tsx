import type { Metadata } from "next";
import GrowthOperatingSystem from "@/views/GrowthOperatingSystem";

export const metadata: Metadata = {
  title: "Growth Operating System — Scalable Business Growth Framework",
  description:
    "Architect predictable, scalable business growth with 10xGrowth's Growth Operating System. Strategy, execution, and measurement in one structured framework for accelerating results.",
  alternates: { canonical: "https://10xgrowth.com/services/growth-operating-system" },
  openGraph: {
    url: "https://10xgrowth.com/services/growth-operating-system",
    title: "Growth Operating System | 10xGrowth",
    description:
      "A structured system for predictable, scalable growth — strategy, execution, and measurement in one framework.",
  },
};

export default function Page() {
  return <GrowthOperatingSystem />;
}
