'use client';

import { motion } from "framer-motion";
import { useGlobalProfile, useUserProfiles } from "@platform/auth";
import { User, Layers, Box, TrendingUp, Zap, Database } from "lucide-react";
import { cn } from "@platform/ui";

const statsGlobal = [
  { label: "Growth Momentum", value: "92%", icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-50" },
  { label: "Active Strategies", value: "5", icon: Layers, color: "text-[hsl(var(--blue-tech))]", bg: "bg-blue-50" },
  { label: "Pending Actions", value: "12", icon: Zap, color: "text-[hsl(var(--orange-action))]", bg: "bg-orange-50" },
];

const statsSpecific = [
  { label: "Execution Score", value: "Excellent", icon: Box, color: "text-indigo-500", bg: "bg-indigo-50" },
  { label: "Context Memory", value: "Syncing", icon: Database, color: "text-[hsl(var(--green-growth))]", bg: "bg-green-50" },
];

export function DashboardContent({ className }: { className?: string }) {
  const { profiles } = useUserProfiles();
  const activeProfile = profiles.find(p => p.isPrimary) || profiles[0] || { title: "Global Profile" };
  const isGlobal = activeProfile.title === "Global Profile" || !activeProfile.id;
  
  const stats = isGlobal ? statsGlobal : statsSpecific;

  return (
    <div className={cn("p-6 space-y-8", className)}>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4 hover:shadow-md transition-all">
            <div className={cn(`p-3 rounded-xl ${stat.bg} ${stat.color}`)}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <p className="text-xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </motion.div>
      
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[hsl(var(--blue-tech))]/5 blur-[80px] -mr-32 -mt-32 rounded-full pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 text-[hsl(var(--blue-tech))] mb-2">
            <Database size={16} />
            <span className="text-xs font-bold uppercase tracking-widest">Memory Context State</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            {isGlobal ? "Global Growth Analytics" : `${activeProfile.title} Strategic Data`}
          </h2>
          <p className="text-slate-600 max-w-2xl leading-relaxed text-lg">
            {isGlobal 
              ? "All strategic data points and memory contexts are being aggregated globally. This view provides a high-level summary of your growth acceleration across the 10x platform." 
              : `The dashboard memory is now specifically filtered for ${activeProfile.title}. All metrics, recommendations, and execution tasks are isolated to this profile's context.`}
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="p-5 rounded-2xl border border-slate-100 bg-slate-50/50 flex flex-col gap-1">
               <span className="text-xs font-medium text-slate-400 uppercase">Context Depth</span>
               <div className="flex items-center justify-between">
                  <span className="text-slate-900 font-bold">{isGlobal ? "Full Ecosystem" : "Isolated"}</span>
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(v => <div key={v} className={cn("w-1.5 h-3 rounded-full", v <= (isGlobal ? 5 : 3) ? "bg-[hsl(var(--green-growth))]" : "bg-slate-200")} />)}
                  </div>
               </div>
             </div>
             <div className="p-5 rounded-2xl border border-slate-100 bg-slate-50/50 flex flex-col gap-1">
               <span className="text-xs font-medium text-slate-400 uppercase">Memory Sync</span>
               <div className="flex items-center justify-between">
                  <span className="text-slate-900 font-bold">Encrypted & Active</span>
                  <div className="animate-pulse w-2 h-2 rounded-full bg-[hsl(var(--blue-tech))]" />
               </div>
             </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
