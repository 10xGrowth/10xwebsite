'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth, ProfileSwitcher, ProfileOnboarding, useUserProfiles } from "@platform/auth";
import { DashboardLayout } from "@platform/ui/components/dashboard";
import { useDashboardMenu } from "@/hooks/use-dashboard-menu";
import { Loader2 } from "lucide-react";
import { NotificationBell } from "@platform/community";

export default function SevaPremiDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { profiles, loading: profilesLoading, refetch } = useUserProfiles();
  const menuItems = useDashboardMenu();

  useEffect(() => {
    if (!authLoading && !user) router.push("/login");
  }, [user, authLoading, router]);

  if (authLoading || profilesLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  // Hard gate: no profiles → full-screen onboarding wizard (no sidebar)
  if (profiles.length === 0) {
    return <ProfileOnboarding onComplete={refetch} />;
  }

  return (
    <DashboardLayout
      menuItems={menuItems}
      profileSwitcher={<ProfileSwitcher />}
      headerActions={<NotificationBell />}
    >
      <div className="flex-1 overflow-y-auto">
        {children}
      </div>
    </DashboardLayout>
  );
}
