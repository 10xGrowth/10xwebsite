'use client';

import { useGlobalProfile, useUserProfiles } from "@platform/auth";
import { User, ChevronDown } from "lucide-react";
import { cn } from "@platform/ui";

export function DashboardHeader({ className }: { className?: string }) {
  const { profile } = useGlobalProfile();
  const { profiles } = useUserProfiles();
  
  const activeProfile = profiles.find(p => p.isPrimary) || profiles[0] || { title: "Global Profile" };

  return (
    <header className={cn("bg-white/80 backdrop-blur-md border-b border-slate-100 py-5 px-6 flex items-center justify-between", className)}>
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500 mt-1">Accelerate your business growth with strategy and execution.</p>
      </div>
      
      <div className="flex items-center gap-4 bg-slate-50 px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer group">
        <div className="p-2 bg-[hsl(var(--blue-tech))]/10 rounded-lg text-[hsl(var(--blue-tech))]">
          <User className="w-5 h-5" />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Active Profile</span>
          <span className="text-sm font-semibold text-slate-700 flex items-center group-hover:text-[hsl(var(--blue-tech))] transition-colors">
            {activeProfile.title}
          </span>
        </div>
        <ChevronDown className="w-4 h-4 text-slate-400 ml-2" />
      </div>
    </header>
  );
}
