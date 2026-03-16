'use client';

import { Sidebar } from "@/components/dashboard/Sidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-[#0F172A]">
      <div className="flex w-full mx-auto">
        <Sidebar className="z-10" />
        <main className="flex-1 flex flex-col min-h-screen pt-[110px]">
          <DashboardHeader />
          <div className="p-6">
            <div className="bg-white/5 p-8 rounded-3xl border border-white/10 text-center">
              <h2 className="text-2xl font-bold text-white mb-2">Settings</h2>
              <p className="text-white/60">Work in progress. This feature will be available soon.</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
