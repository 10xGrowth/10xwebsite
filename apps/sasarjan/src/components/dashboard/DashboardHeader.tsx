'use client';

import { useGlobalProfile, useUserProfiles } from "@platform/auth";
import { User, ChevronDown } from "lucide-react";
import { cn } from "@platform/ui";

export function DashboardHeader({ className }: { className?: string }) {
  const { profile } = useGlobalProfile();
  const { profiles } = useUserProfiles();
  
  // Real implementation would likely maintain state or read from URL/Cookies
  const activeProfile = profiles.find(p => p.isPrimary) || profiles[0] || { title: "Global" };

  return (
    <header className={cn("bg-[#0F172A]/80 backdrop-blur-md border-b border-white/10 py-5 px-6 flex items-center justify-between", className)}>
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-sm text-white/60 mt-1">Manage your profiles, track progress, and configure settings.</p>
      </div>
      
      <div className="flex items-center gap-4 bg-white/5 px-4 py-2 rounded-xl border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
        <div className="p-2 bg-primary/20 rounded-lg text-primary">
          <User className="w-5 h-5" />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] text-white/60 font-medium uppercase tracking-wider">Active Profile</span>
          <span className="text-sm font-semibold text-white flex items-center">
            {activeProfile.title}
          </span>
        </div>
        <ChevronDown className="w-4 h-4 text-white/60 ml-2" />
      </div>
    </header>
  );
}
