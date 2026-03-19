'use client';

import { DashboardLayout } from "@platform/ui/components/dashboard";
import { LayoutDashboard, UserCircle, CreditCard, Settings, Settings as SettingsIcon } from "lucide-react";
import { Navigation } from "@/components/Navigation";

const menuItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Profile", href: "/myprofile", icon: UserCircle },
  { name: "Billing", href: "/dashboard/billing", icon: CreditCard },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function SettingsPage() {
  return (
    <>
      <Navigation />
      <DashboardLayout menuItems={menuItems}>
        <div className="p-6">
          <div className="bg-card p-12 rounded-3xl border border-border text-center shadow-sm">
            <div className="w-16 h-16 bg-muted text-muted-foreground rounded-2xl flex items-center justify-center mx-auto mb-4">
              <SettingsIcon size={32} />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Settings</h2>
            <p className="text-muted-foreground text-lg">Settings – Work in Progress</p>
            <div className="mt-8 pt-8 border-t border-border max-w-sm mx-auto">
              <p className="text-sm text-muted-foreground">Advanced profile and platform configurations will be available here soon.</p>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </>
  );
}
