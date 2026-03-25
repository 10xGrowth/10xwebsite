import type { Metadata } from "next";
import DashboardWrapper from "./DashboardWrapper";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your SaSarjan dashboard.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <DashboardWrapper />;
}
