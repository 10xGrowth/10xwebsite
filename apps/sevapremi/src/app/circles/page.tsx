import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CirclesPageRoot } from "@platform/circles";
import { appConfig } from "@/config";

export const metadata: Metadata = {
  title: "Browse Circles",
  description: "Discover active Circles near you and join causes you care about.",
};

export default function CirclesPage() {
  if (!appConfig.features?.circles?.enabled) notFound();

  return <CirclesPageRoot />;
}
