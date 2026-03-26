import type { Metadata } from "next";
import { DashboardContent } from "@/components/dashboard/DashboardContent";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your SevaPremi dashboard.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <DashboardContent />;
}
