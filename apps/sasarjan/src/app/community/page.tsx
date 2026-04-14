import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CommunityPageRoot } from "@platform/community";
import { appConfig } from "@/config";

export const metadata: Metadata = {
  title: "Community",
  description: "Connect, share, and grow with the SaSarjan community.",
};

export default function CommunityPage() {
  if (!appConfig.features?.community?.enabled) notFound();

  return <CommunityPageRoot />;
}
