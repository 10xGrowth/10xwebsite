import type { Metadata } from "next";
import ZohoBusinessOperatingSystem from "@/views/ZohoBusinessOperatingSystem";

export const metadata: Metadata = {
  title: "Zoho Business Operating System | 10xGrowth",
  description:
    "Unify your business on Zoho — CRM, operations, and analytics in one integrated growth platform. 10xGrowth's certified Zoho implementation experts.",
  alternates: { canonical: "https://10xgrowth.com/services/zoho-business-operating-system" },
  openGraph: {
    url: "https://10xgrowth.com/services/zoho-business-operating-system",
    images: [{ url: "https://10xgrowth.com/favicon.png" }],
    type: "website",
    siteName: "10xGrowth",
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://10xgrowth.com/favicon.png"],
  },
};

export default function Page() {
  return <ZohoBusinessOperatingSystem />;
}
