"use client";

import { useIsMobile } from "@platform/ui";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@platform/ui/components/tabs";
import { AccountSection } from "./AccountSection";
import { SecuritySection } from "./SecuritySection";
import { PrivacySection } from "./PrivacySection";
import { BillingSection } from "./BillingSection";
import { DangerZoneSection } from "./DangerZoneSection";
import { ProfileManager } from "@platform/auth";
import { ScrollArea } from "@platform/ui/components/scroll-area";
import { Suspense } from "react";
import { Shield, User, Lock, CreditCard, AlertTriangle, Users } from "lucide-react";

export function SettingsContent() {
  const isMobile = useIsMobile();
  
  return (
    <div className="flex-1 w-full max-w-6xl mx-auto p-4 md:p-6 lg:p-8">
      <div className="mb-6 md:mb-10 text-left">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Settings</h2>
        <p className="text-muted-foreground mt-2">Manage your account settings, profiles, and preferences.</p>
      </div>

      <Tabs defaultValue="profiles" className="flex flex-col md:flex-row gap-6 md:gap-10">
        <div className="w-full md:w-[240px] lg:w-[280px] shrink-0">
          {isMobile ? (
            <div className="sticky top-0 z-10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 pb-2">
              <ScrollArea className="w-full whitespace-nowrap rounded-md border pb-0">
                <TabsList className="w-full justify-start h-auto p-1 bg-transparent border-b flex-nowrap mb-0">
                  <TabsTrigger value="profiles" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-2 mx-1"><Users className="w-4 h-4 mr-2" />Profiles</TabsTrigger>
                  <TabsTrigger value="account" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-2 mx-1"><User className="w-4 h-4 mr-2" />Account</TabsTrigger>
                  <TabsTrigger value="security" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-2 mx-1"><Lock className="w-4 h-4 mr-2" />Security</TabsTrigger>
                  <TabsTrigger value="privacy" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-2 mx-1"><Shield className="w-4 h-4 mr-2" />Privacy</TabsTrigger>
                  <TabsTrigger value="billing" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-2 mx-1"><CreditCard className="w-4 h-4 mr-2" />Billing</TabsTrigger>
                  <TabsTrigger value="danger-zone" className="rounded-none border-b-2 border-transparent data-[state=active]:border-destructive data-[state=active]:text-destructive data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-2 mx-1"><AlertTriangle className="w-4 h-4 mr-2" />Danger Zone</TabsTrigger>
                </TabsList>
              </ScrollArea>
            </div>
          ) : (
            <div className="sticky top-6">
              <TabsList className="flex flex-col w-full h-auto bg-transparent items-start space-y-1 p-0">
                <TabsTrigger value="profiles" className="w-full justify-start rounded-xl px-4 py-3 data-[state=active]:bg-muted hover:bg-muted/50 transition-colors font-semibold">
                  <Users className="w-4 h-4 mr-3" />
                  App Profiles
                </TabsTrigger>
                <TabsTrigger value="account" className="w-full justify-start rounded-xl px-4 py-3 data-[state=active]:bg-muted hover:bg-muted/50 transition-colors font-semibold">
                  <User className="w-4 h-4 mr-3" />
                  Personal Info
                </TabsTrigger>
                <TabsTrigger value="security" className="w-full justify-start rounded-xl px-4 py-3 data-[state=active]:bg-muted hover:bg-muted/50 transition-colors font-semibold">
                  <Lock className="w-4 h-4 mr-3" />
                  Security
                </TabsTrigger>
                <TabsTrigger value="privacy" className="w-full justify-start rounded-xl px-4 py-3 data-[state=active]:bg-muted hover:bg-muted/50 transition-colors font-semibold">
                  <Shield className="w-4 h-4 mr-3" />
                  Privacy
                </TabsTrigger>
                <TabsTrigger value="billing" className="w-full justify-start rounded-xl px-4 py-3 data-[state=active]:bg-muted hover:bg-muted/50 transition-colors font-semibold">
                  <CreditCard className="w-4 h-4 mr-3" />
                  Subscription
                </TabsTrigger>
                <div className="pt-8 w-full">
                   <div className="px-4 py-2 text-[10px] uppercase font-bold text-muted-foreground tracking-wider mb-1">Critical Settings</div>
                   <TabsTrigger value="danger-zone" className="w-full justify-start rounded-xl px-4 py-3 text-destructive data-[state=active]:text-destructive data-[state=active]:bg-destructive/10 hover:bg-destructive/5 transition-colors font-semibold">
                     <AlertTriangle className="w-4 h-4 mr-3" />
                     Danger Zone
                   </TabsTrigger>
                </div>
              </TabsList>
            </div>
          )}
        </div>

        <div className="flex-1 w-full max-w-4xl min-h-[500px]">
          <Suspense fallback={<div className="h-[400px] w-full animate-pulse bg-muted rounded-3xl" />}>
            <TabsContent value="profiles" className="m-0 focus-visible:outline-none focus-visible:ring-0">
               <ProfileManager />
            </TabsContent>
            
            <TabsContent value="account" className="m-0 focus-visible:outline-none focus-visible:ring-0">
              <AccountSection />
            </TabsContent>
            
            <TabsContent value="security" className="m-0 focus-visible:outline-none focus-visible:ring-0">
               <SecuritySection />
            </TabsContent>
            
            <TabsContent value="privacy" className="m-0 focus-visible:outline-none focus-visible:ring-0">
              <PrivacySection />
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
