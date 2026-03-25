import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CommunityPageRoot } from "@platform/community";
import { appConfig } from "@/config";

export const metadata: Metadata = {
  title: "Community",
  description: "Connect with changemakers, share stories, and grow with the SevaPremi community.",
};

export default function CommunityPage() {
  if (!appConfig.features?.community?.enabled) notFound();

  return <CommunityPageRoot />;
}
