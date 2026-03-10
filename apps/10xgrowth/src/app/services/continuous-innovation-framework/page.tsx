import type { Metadata } from "next";
import ContinuousInnovationFramework from "@/views/ContinuousInnovationFramework";

export const metadata: Metadata = {
  title: "Continuous Innovation Framework — Build a Culture of Innovation",
  description:
    "Build a culture of continuous innovation with 10xGrowth's proven framework adopted by leading organizations. Design Thinking, business strategy, and execution at scale.",
  alternates: { canonical: "https://10xgrowth.com/services/continuous-innovation-framework" },
  openGraph: {
    url: "https://10xgrowth.com/services/continuous-innovation-framework",
    title: "Continuous Innovation Framework | 10xGrowth",
    description:
      "A proven framework for continuous innovation — Design Thinking, strategy, and execution at scale.",
  },
};

export default function Page() {
  return <ContinuousInnovationFramework />;
}
