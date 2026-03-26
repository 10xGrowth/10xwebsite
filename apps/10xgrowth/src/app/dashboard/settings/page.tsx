'use client';

import { useDashboardMenu } from "@platform/ui";
import { DashboardLayout } from "@platform/ui/components/dashboard";
import { Settings as SettingsIcon, User } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { ProfileManager } from "@platform/auth";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@platform/ui/components/tabs";

export default function SettingsPage() {
  const menuItems = useDashboardMenu();
  return (
    <div className="pt-20">
      <Navigation />
      <DashboardLayout menuItems={menuItems}>
        <div className="p-4 md:p-8 max-w-5xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Settings</h1>
            <p className="text-muted-foreground">Manage your account and identities.</p>
          </div>
          
          <Tabs defaultValue="profiles" className="space-y-6">
            <TabsList className="bg-muted/50 p-1 rounded-xl">
              <TabsTrigger value="profiles" className="rounded-lg gap-2">
                <User size={16} /> Profiles
              </TabsTrigger>
              <TabsTrigger value="account" className="rounded-lg gap-2">
                <SettingsIcon size={16} /> Account
              </TabsTrigger>
            </TabsList>

            <TabsContent value="profiles" className="border-none p-0 outline-none">
              <ProfileManager />
            </TabsContent>

            <TabsContent value="account" className="border-none p-0 outline-none">
              <div className="bg-card p-12 rounded-3xl border border-border text-center shadow-sm">
                <div className="w-16 h-16 bg-muted text-muted-foreground rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <SettingsIcon size={32} />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-2">Account Settings</h2>
                <p className="text-muted-foreground">Additional account settings will be available here soon.</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DashboardLayout>
    </div>
  );
}
