'use client';

import { Dashboard } from "@platform/auth";
import { Navigation } from "@/components/Navigation";

export default function DashboardPage() {
  return <Dashboard navigation={<Navigation />} />;
}
