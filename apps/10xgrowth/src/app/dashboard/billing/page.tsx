import type { Metadata } from "next";
import BillingWrapper from "./BillingWrapper";

export const metadata: Metadata = {
  title: "Billing & Wallet",
  description: "Manage your 10xGrowth credits and billing.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <BillingWrapper />;
}
