"use client";

import { useIsMobile } from "../../use-mobile";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs";
import { AccountSection } from "./AccountSection";
import { NotificationsSection } from "./NotificationsSection";
import { PrivacySection } from "./PrivacySection";
import { DangerZoneSection } from "./DangerZoneSection";
import { ScrollArea } from "../scroll-area";
import { Suspense } from "react";

export function SettingsContent() {
  const isMobile = useIsMobile();
  
  return (
    <div className="flex-1 w-full max-w-6xl mx-auto p-4 md:p-6 lg:p-8">
      <div className="mb-6 md:mb-8 text-left mt-10 md:mt-0">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Settings</h2>
        <p className="text-muted-foreground mt-2">Manage your account settings and preferences.</p>
      </div>

      <Tabs defaultValue="account" className="flex flex-col md:flex-row gap-6 md:gap-10">
        <div className="w-full md:w-[220px] lg:w-[250px] shrink-0">
          {isMobile ? (
            <ScrollArea className="w-full whitespace-nowrap rounded-md border pb-2 md:pb-0">
              <TabsList className="w-full justify-start h-auto p-1 bg-transparent border-b rounded-none mb-4 pb-0 flex-nowrap">
                <TabsTrigger value="account" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-2 mx-1">Account</TabsTrigger>
                <TabsTrigger value="notifications" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-2 mx-1">Notifications</TabsTrigger>
                <TabsTrigger value="privacy" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-2 mx-1">Privacy</TabsTrigger>
                <TabsTrigger value="danger-zone" className="rounded-none border-b-2 border-transparent data-[state=active]:border-destructive data-[state=active]:text-destructive data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-2 mx-1">Danger Zone</TabsTrigger>
              </TabsList>
            </ScrollArea>
          ) : (
            <TabsList className="flex flex-col w-full h-auto bg-transparent items-start space-y-1 p-0">
              <TabsTrigger value="account" className="w-full justify-start rounded-md px-4 py-2.5 data-[state=active]:bg-muted hover:bg-muted/50 transition-colors">Account</TabsTrigger>
              <TabsTrigger value="notifications" className="w-full justify-start rounded-md px-4 py-2.5 data-[state=active]:bg-muted hover:bg-muted/50 transition-colors">Notifications</TabsTrigger>
              <TabsTrigger value="privacy" className="w-full justify-start rounded-md px-4 py-2.5 data-[state=active]:bg-muted hover:bg-muted/50 transition-colors">Privacy</TabsTrigger>
              <TabsTrigger value="danger-zone" className="w-full justify-start rounded-md px-4 py-2.5 text-destructive data-[state=active]:text-destructive data-[state=active]:bg-destructive/10 hover:bg-destructive/5 transition-colors">Danger Zone</TabsTrigger>
            </TabsList>
          )}
        </div>

        <div className="flex-1 w-full max-w-3xl min-h-[400px]">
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
            
            <TabsContent value="danger-zone" className="m-0 focus-visible:outline-none focus-visible:ring-0">
              <DangerZoneSection />
            </TabsContent>
          </Suspense>
        </div>
      </Tabs>
    </div>
  );
}
