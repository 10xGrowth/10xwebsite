import type { Metadata } from "next";
import Dashboard from "@/views/Dashboard";

export const metadata: Metadata = {
  title: "Dashboard | 10xGrowth",
  description: "Your 10xGrowth dashboard.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Dashboard />;
}
