'use client';

import { useDashboardMenu } from "@platform/ui";
import { DashboardLayout } from "@platform/ui/components/dashboard";
import { Navigation } from "@/components/Navigation";
import { WalletView } from "@platform/auth";

export default function BillingPage() {
  const menuItems = useDashboardMenu();
  return (
    <div className="pt-20">
      <Navigation />
      <DashboardLayout menuItems={menuItems}>
        <div className="max-w-5xl mx-auto p-6 lg:p-12">
          <div className="mb-10">
            <h1 className="text-4xl font-bold text-foreground mb-2">Billing & Credits</h1>
            <p className="text-muted-foreground text-lg">Manage your tokens and subscription plan.</p>
          </div>
          
          <WalletView />
        </div>
      </DashboardLayout>
    </div>
  );
}
