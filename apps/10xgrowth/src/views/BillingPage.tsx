'use client';

import { WalletView, Pricing } from "@platform/auth";
import { Navigation } from "@/components/Navigation";
import { DashboardLayout } from "@platform/ui/components/dashboard";
import { useDashboardMenu } from "@platform/ui";
import { useUserProfiles } from "@platform/auth";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@platform/ui/components/tabs";
import { useState } from "react";
import { Wallet, Sparkles } from "lucide-react";

export function BillingView() {
  const [activeTab, setActiveTab] = useState("overview");
  const { profiles } = useUserProfiles();
  const menuItems = useDashboardMenu();
  const activeProfile = profiles.find((p) => p.isPrimary) ?? profiles[0];

  return (
    <>
      <Navigation />
      <DashboardLayout
        menuItems={menuItems}
        activeProfileTitle={activeProfile?.title ?? "Global Profile"}
        headerDescription="Manage your credits, billing, and subscription plans."
      >
        <div className="p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <TabsList className="bg-muted/50 p-1 rounded-xl h-12">
                <TabsTrigger value="overview" className="rounded-lg px-6 data-[state=active]:bg-background data-[state=active]:shadow-sm flex items-center gap-2 transition-all">
                  <Wallet size={16} /> Overview
                </TabsTrigger>
                <TabsTrigger value="plans" className="rounded-lg px-6 data-[state=active]:bg-background data-[state=active]:shadow-sm flex items-center gap-2 transition-all">
                  <Sparkles size={16} className="text-primary" /> Upgrade Plans
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="overview" className="mt-6 focus-visible:outline-none">
              <WalletView onViewPlans={() => setActiveTab("plans")} />
            </TabsContent>

            <TabsContent value="plans" className="mt-6 focus-visible:outline-none">
              <Pricing />
            </TabsContent>
          </Tabs>
        </div>
      </DashboardLayout>
    </>
  );
}


