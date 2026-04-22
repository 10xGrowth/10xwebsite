'use client';

import { usePathname } from "next/navigation";
import { useAuth, ProfileSwitcher } from "@platform/auth";
import { DashboardLayout } from "@platform/ui/components/dashboard";
import { useDashboardMenu } from "@/hooks/use-dashboard-menu";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SHELL_EXCLUDED = ['/login', '/signup', '/forgot-password', '/reset-password'];

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const menuItems = useDashboardMenu();

  const isAuthRoute = SHELL_EXCLUDED.some(r => pathname.startsWith(r));

  if (!loading && user && !isAuthRoute) {
    return (
      <DashboardLayout menuItems={menuItems} profileSwitcher={<ProfileSwitcher />}>
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </DashboardLayout>
    );
  }

  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
