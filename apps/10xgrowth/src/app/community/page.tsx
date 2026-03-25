import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CommunityPageRoot } from "@platform/community";
import { appConfig } from "@/config";

export const metadata: Metadata = {
  title: "Community",
  description: "Connect and grow with the 10xGrowth community.",
};

export default function CommunityPage() {
  if (!appConfig.features.community?.enabled) notFound();

  return <CommunityPageRoot />;
}
