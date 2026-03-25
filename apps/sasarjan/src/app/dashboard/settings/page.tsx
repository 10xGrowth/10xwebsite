'use client';

import { DashboardLayout } from "@platform/ui/components/dashboard";
import { useDashboardMenu, SettingsContent } from "@platform/ui";

export default function SettingsPage() {
  const menuItems = useDashboardMenu();
  return (
    <DashboardLayout menuItems={menuItems}>
      <SettingsContent />
    </DashboardLayout>
  );
}
