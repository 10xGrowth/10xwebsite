'use client';

import { Sidebar } from "@/components/dashboard/Sidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { Profile } from "@platform/auth";

export default function MyProfilePage() {
  return (
    <div className="min-h-screen bg-[#0F172A]">
      <div className="flex w-full mx-auto">
        <Sidebar className="z-10" />
        <main className="flex-1 flex flex-col min-h-screen pt-[110px]">
          <DashboardHeader />
          <div className="p-6">
            <div className="bg-white/5 rounded-3xl border border-white/10 shadow-sm overflow-hidden">
               <Profile containerClassName="pt-6 pb-12 bg-transparent" />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
