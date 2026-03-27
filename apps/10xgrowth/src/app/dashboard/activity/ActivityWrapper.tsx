'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth, ProfileSwitcher } from "@platform/auth";
import { DashboardLayout } from "@platform/ui/components/dashboard";
import { useDashboardMenu } from "@platform/ui";
import { Navigation } from "@/components/Navigation";
import { ActivityContent } from "@/components/dashboard/ActivityContent";

export default function ActivityWrapper() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const menuItems = useDashboardMenu();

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
        profileSwitcher={<ProfileSwitcher />}
        headerDescription="Track all your community interactions and contributions."
      >
        <ActivityContent className="flex-1" />
      </DashboardLayout>
    </div>
  );
}
