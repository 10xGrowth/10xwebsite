"use client";

import { useIsMobile } from "../../use-mobile";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs";
import { AccountSection } from "./AccountSection";
import { NotificationsSection } from "./NotificationsSection";
import { PrivacySection } from "./PrivacySection";
import { SecuritySection } from "./SecuritySection";
import { BillingSection } from "./BillingSection";
import { DangerZoneSection } from "./DangerZoneSection";
import { ScrollArea } from "../scroll-area";
import { Suspense } from "react";
import { Shield, User, Bell, Lock, CreditCard, AlertTriangle, Eye } from "lucide-react";

export function SettingsContent() {
  const isMobile = useIsMobile();
  
  return (
    <div className="flex-1 w-full max-w-6xl mx-auto p-4 md:p-6 lg:p-8">
      <div className="mb-6 md:mb-8 text-left mt-10 md:mt-0">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Settings</h2>
        <p className="text-muted-foreground mt-2">Manage your account settings and preferences.</p>
      </div>

      <Tabs defaultValue="account" className="flex flex-col md:flex-row gap-6 md:gap-10">
        <div className="w-full md:w-[240px] lg:w-[280px] shrink-0">
          {isMobile ? (
            <div className="sticky top-0 z-10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 pb-2">
              <ScrollArea className="w-full whitespace-nowrap rounded-md border pb-0">
                <TabsList className="w-full justify-start h-auto p-1 bg-transparent border-b flex-nowrap mb-0">
                  <TabsTrigger value="account" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-2 mx-1"><User className="w-4 h-4 mr-2" />Account</TabsTrigger>
                  <TabsTrigger value="notifications" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-2 mx-1"><Bell className="w-4 h-4 mr-2" />Notifications</TabsTrigger>
                  <TabsTrigger value="privacy" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-2 mx-1"><Eye className="w-4 h-4 mr-2" />Privacy</TabsTrigger>
                  <TabsTrigger value="security" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-2 mx-1"><Lock className="w-4 h-4 mr-2" />Security</TabsTrigger>
                  <TabsTrigger value="billing" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-2 mx-1"><CreditCard className="w-4 h-4 mr-2" />Billing</TabsTrigger>
                  <TabsTrigger value="danger-zone" className="rounded-none border-b-2 border-transparent data-[state=active]:border-destructive data-[state=active]:text-destructive data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-2 mx-1"><AlertTriangle className="w-4 h-4 mr-2" />Danger Zone</TabsTrigger>
                </TabsList>
              </ScrollArea>
            </div>
          ) : (
            <div className="sticky top-6">
              <TabsList className="flex flex-col w-full h-auto bg-transparent items-start space-y-1 p-0">
                <TabsTrigger value="account" className="w-full justify-start rounded-md px-4 py-3 data-[state=active]:bg-muted hover:bg-muted/50 transition-colors">
                  <User className="w-4 h-4 mr-3" />
                  Account
                </TabsTrigger>
                <TabsTrigger value="notifications" className="w-full justify-start rounded-md px-4 py-3 data-[state=active]:bg-muted hover:bg-muted/50 transition-colors">
                  <Bell className="w-4 h-4 mr-3" />
                  Notifications
                </TabsTrigger>
                <TabsTrigger value="privacy" className="w-full justify-start rounded-md px-4 py-3 data-[state=active]:bg-muted hover:bg-muted/50 transition-colors">
                  <Shield className="w-4 h-4 mr-3" />
                  Privacy
                </TabsTrigger>
                <TabsTrigger value="security" className="w-full justify-start rounded-md px-4 py-3 data-[state=active]:bg-muted hover:bg-muted/50 transition-colors">
                  <Lock className="w-4 h-4 mr-3" />
                  Security
                </TabsTrigger>
                <TabsTrigger value="billing" className="w-full justify-start rounded-md px-4 py-3 data-[state=active]:bg-muted hover:bg-muted/50 transition-colors">
                  <CreditCard className="w-4 h-4 mr-3" />
                  Billing
                </TabsTrigger>
                <TabsTrigger value="danger-zone" className="w-full justify-start rounded-md px-4 py-3 text-destructive data-[state=active]:text-destructive data-[state=active]:bg-destructive/10 hover:bg-destructive/5 transition-colors mt-4">
                  <AlertTriangle className="w-4 h-4 mr-3" />
                  Danger Zone
                </TabsTrigger>
              </TabsList>
            </div>
          )}
        </div>

        <div className="flex-1 w-full max-w-4xl min-h-[400px]">
          <Suspense fallback={<div className="h-[400px] w-full animate-pulse bg-muted rounded-xl" />}>
            <TabsContent value="account" className="m-0 focus-visible:outline-none focus-visible:ring-0">
              <AccountSection />
            </TabsContent>
            
            <TabsContent value="notifications" className="m-0 focus-visible:outline-none focus-visible:ring-0">
              <NotificationsSection />
            </TabsContent>
            
            <TabsContent value="privacy" className="m-0 focus-visible:outline-none focus-visible:ring-0">
              <PrivacySection />
            </TabsContent>

            <TabsContent value="security" className="m-0 focus-visible:outline-none focus-visible:ring-0">
              <SecuritySection />
            </TabsContent>

            <TabsContent value="billing" className="m-0 focus-visible:outline-none focus-visible:ring-0">
              <BillingSection />
            </TabsContent>
            
            <TabsContent value="danger-zone" className="m-0 focus-visible:outline-none focus-visible:ring-0">
              <DangerZoneSection />
            </TabsContent>
          </Suspense>
        </div>
      </Tabs>
    </div>
  );
}
