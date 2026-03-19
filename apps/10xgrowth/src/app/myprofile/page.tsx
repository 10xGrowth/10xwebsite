'use client';

import { Sidebar } from "@/components/dashboard/Sidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { Navigation } from "@/components/Navigation";
import { Profile } from "@platform/auth";

export default function MyProfilePage() {
  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col">
      <Navigation />
      <div className="flex w-full mx-auto max-w-[1600px] flex-1">
        <Sidebar className="z-10" />
        <main className="flex-1 flex flex-col min-h-screen pt-[110px]">
          <DashboardHeader />
          <div className="p-6">
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
               <Profile containerClassName="pt-6 pb-12 bg-transparent" />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
