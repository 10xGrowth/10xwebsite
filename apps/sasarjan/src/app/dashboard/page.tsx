import type { Metadata } from "next";
import { Dashboard } from "@platform/auth";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your SaSarjan dashboard.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Dashboard containerClassName="pt-32 bg-transparent" />;
}
