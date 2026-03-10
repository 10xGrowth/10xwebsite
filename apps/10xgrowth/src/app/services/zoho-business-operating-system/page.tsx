import type { Metadata } from "next";
import ZohoBusinessOperatingSystem from "@/views/ZohoBusinessOperatingSystem";

export const metadata: Metadata = {
  title: "Zoho Business Operating System — Unified CRM, Operations & Analytics",
  description:
    "Unify your business on Zoho with 10xGrowth's certified implementation experts. CRM, operations, and analytics in one integrated platform to accelerate business growth.",
  alternates: { canonical: "https://10xgrowth.com/services/zoho-business-operating-system" },
  openGraph: {
    url: "https://10xgrowth.com/services/zoho-business-operating-system",
    title: "Zoho Business Operating System | 10xGrowth",
    description:
      "Unify your business on Zoho — CRM, operations, and analytics in one integrated growth platform.",
  },
};

export default function Page() {
  return <ZohoBusinessOperatingSystem />;
}
