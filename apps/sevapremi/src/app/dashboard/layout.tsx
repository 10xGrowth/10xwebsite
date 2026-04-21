'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth, ProfileSwitcher } from "@platform/auth";
import { DashboardLayout } from "@platform/ui/components/dashboard";
import { useDashboardMenu } from "@/hooks/use-dashboard-menu";
import { NotificationBell } from "@platform/community";

export default function SevaPremiDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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
