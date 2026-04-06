import { useDashboardMenu } from "@platform/ui";
import { DashboardLayout } from "@platform/ui/components/dashboard";
import { Navigation } from "@/components/Navigation";
import { SettingsContent } from "../../../components/settings/SettingsContent";

export default function SettingsPage() {
  const menuItems = useDashboardMenu();
  return (
    <>
      <Navigation />
      <DashboardLayout menuItems={menuItems}>
        <SettingsContent />
      </DashboardLayout>
    </>
  );
}

