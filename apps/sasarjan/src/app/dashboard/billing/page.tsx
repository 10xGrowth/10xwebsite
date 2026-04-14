'use client';

import { DashboardLayout } from "@platform/ui/components/dashboard";
import { useDashboardMenu } from "@platform/ui";
import { NotificationBell } from "@platform/community";


export default function BillingPage() {
  const menuItems = useDashboardMenu();
  return (
    <DashboardLayout menuItems={menuItems}
      headerActions={<NotificationBell />}
    >
      <div className="p-6">
        <div className="bg-muted/50 p-8 rounded-3xl border border-border text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">Billing</h2>
          <p className="text-muted-foreground">Work in progress. This feature will be available soon.</p>
        </div>
      </div>
    </DashboardLayout>
  );
}
