'use client';

import { Sidebar } from "./Sidebar";
import { DashboardHeader } from "./DashboardHeader";
import type { MenuItem } from "./Sidebar";

interface DashboardLayoutProps {
  menuItems: MenuItem[];
  children: React.ReactNode;
  activeProfileTitle?: string;
  headerDescription?: string;
  showProfile?: boolean;
  profileSwitcher?: React.ReactNode;
  headerActions?: React.ReactNode;
}

export function DashboardLayout({
  menuItems,
  children,
  activeProfileTitle,
  headerDescription,
  showProfile = true,
  profileSwitcher,
  headerActions,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex flex-col md:flex-row w-full mx-auto">
        <Sidebar menuItems={menuItems} className="z-10" />
        <main className="flex-1 flex flex-col min-h-screen pt-[70px] md:pt-[110px]">
          <DashboardHeader
            activeProfileTitle={activeProfileTitle}
            description={headerDescription}
            showProfile={showProfile}
            profileSwitcher={profileSwitcher}
            headerActions={headerActions}
          />
          {children}
        </main>
      </div>
    </div>
  );
}
