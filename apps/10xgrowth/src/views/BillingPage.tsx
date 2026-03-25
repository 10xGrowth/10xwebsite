'use client';

import { WalletView } from "@platform/auth";
import { Navigation } from "@/components/Navigation";
import { DashboardLayout } from "@platform/ui/components/dashboard";
import { useDashboardMenu } from "@platform/ui";
import { useUserProfiles } from "@platform/auth";

export function BillingView() {
  const { profiles } = useUserProfiles();
  const menuItems = useDashboardMenu();
  const activeProfile = profiles.find((p) => p.isPrimary) ?? profiles[0];

  return (
    <div className="pt-20">
      <Navigation />
      <DashboardLayout
        menuItems={menuItems}
        activeProfileTitle={activeProfile?.title ?? "Global Profile"}
        headerDescription="Manage your credits, billing, and subscription plans."
      >
        <div className="p-6">
          <WalletView />
        </div>
      </DashboardLayout>
    </div>
  );
}
