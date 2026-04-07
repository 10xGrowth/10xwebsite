'use client';

import { DashboardLayout } from "@platform/ui/components/dashboard";
import { useDashboardMenu } from "@platform/ui";
import { SettingsContent } from "../../../components/settings/SettingsContent";
import { NotificationBell } from "@platform/community";


export default function SettingsPage() {
  const menuItems = useDashboardMenu();
  return (
    <DashboardLayout menuItems={menuItems}
      headerActions={<NotificationBell />}
    >
      <SettingsContent />
    </DashboardLayout>
  );
}
