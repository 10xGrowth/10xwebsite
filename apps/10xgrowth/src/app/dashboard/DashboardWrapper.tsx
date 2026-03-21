'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth, useUserProfiles } from "@platform/auth";
import { DashboardLayout } from "@platform/ui/components/dashboard";
import { DashboardContent } from "@/components/dashboard/DashboardContent";
import { Navigation } from "@/components/Navigation";

import { useDashboardMenu } from "@platform/ui";

export default function DashboardWrapper() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const { profiles } = useUserProfiles();
  const menuItems = useDashboardMenu();
  const activeProfile = profiles.find((p) => p.isPrimary) ?? profiles[0];

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="pt-20">
      <Navigation />
      <DashboardLayout
        menuItems={menuItems}
        activeProfileTitle={activeProfile?.title ?? "Global Profile"}
        headerDescription="Accelerate your business growth with strategy and execution."
      >
        <DashboardContent className="flex-1" />
      </DashboardLayout>
    </div>
  );
}
