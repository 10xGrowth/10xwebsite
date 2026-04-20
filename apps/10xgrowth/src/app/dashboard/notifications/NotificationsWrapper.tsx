'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth, ProfileSwitcher, useUserProfiles } from "@platform/auth";
import { DashboardLayout } from "@platform/ui/components/dashboard";
import { useDashboardMenu } from "@platform/ui";
import { Navigation } from "@/components/Navigation";
import { NotificationBell, NotificationsContent } from "@platform/community";

export default function NotificationsWrapper() {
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
    <>
      <Navigation />
      <DashboardLayout
        menuItems={menuItems}
        activeProfileTitle={activeProfile?.title ?? "My Dashboard"}
        headerDescription="Stay updated with the latest activity and business growth alerts."
        profileSwitcher={<ProfileSwitcher />}
        headerActions={<NotificationBell />}
      >
        <NotificationsContent className="flex-1" />
      </DashboardLayout>
    </>
  );
}
