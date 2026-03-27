'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth, ProfileSwitcher } from "@platform/auth";
import { DashboardLayout } from "@platform/ui/components/dashboard";
import { useDashboardMenu } from "@platform/ui";
import { Navigation } from "@/components/Navigation";
import { BookmarksContent } from "@/components/dashboard/BookmarksContent";

export default function BookmarksWrapper() {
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
        headerDescription="Access all the community content you've saved for later."
      >
        <BookmarksContent className="flex-1" />
      </DashboardLayout>
    </div>
  );
}
