'use client';

import { motion } from "framer-motion";
import { useGlobalProfile, useUserProfiles } from "@platform/auth";
import { User, Layers, Box, TrendingUp, Zap } from "lucide-react";
import { cn } from "@platform/ui";

const statsGlobal = [
  { label: "Overall Progress", value: "84%", icon: TrendingUp, color: "text-emerald-400", bg: "bg-emerald-500/10" },
  { label: "Initiatives Joined", value: "3", icon: Layers, color: "text-purple-400", bg: "bg-purple-500/10" },
  { label: "Action Items", value: "8", icon: Zap, color: "text-amber-400", bg: "bg-amber-500/10" },
];

const statsProject = [
  { label: "Project Health", value: "Excellent", icon: Box, color: "text-violet-400", bg: "bg-violet-500/10" },
  { label: "Tasks Completed", value: "12", icon: Layers, color: "text-amber-400", bg: "bg-amber-500/10" },
];

export function DashboardContent({ className }: { className?: string }) {
  const { profiles } = useUserProfiles();
  const activeProfile = profiles.find(p => p.isPrimary) || profiles[0] || { title: "Global" };
  const isGlobal = activeProfile.title === "Global" || !activeProfile.id;
  
  const stats = isGlobal ? statsGlobal : statsProject;

  return (
    <div className={cn("p-6 space-y-8", className)}>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={stat.label} className="bg-white/5 p-6 rounded-2xl shadow-sm border border-white/10 flex items-center space-x-4 hover:bg-white/10 transition-colors">
            <div className={cn(`p-3 rounded-xl ${stat.bg} ${stat.color}`)}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-white/60">{stat.label}</p>
              <p className="text-xl font-bold text-white">{stat.value}</p>
            </div>
          </div>
        ))}
      </motion.div>
      
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white/5 p-8 rounded-3xl shadow-sm border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] -mr-32 -mt-32 rounded-full pointer-events-none" />
        <div className="relative z-10">
          <h2 className="text-xl font-bold text-white mb-4">
            {isGlobal ? "Global Operations" : `${activeProfile.title} Details`}
          </h2>
          <p className="text-white/60 max-w-2xl leading-relaxed">
            {isGlobal 
              ? "Welcome to your general dashboard. Here you can see an overview of your activity across all initiatives and projects you participate in within the SaSarjan ecosystem. Your growth engine is running seamlessly." 
              : `This dashboard view is currently filtered to show data relevant to ${activeProfile.title}. All metrics and action items focus exclusively on this specific context.`}
          </p>

          <div className="mt-8 space-y-4">
             <div className="p-4 rounded-xl border border-white/5 bg-black/20 flex items-center justify-between">
               <div className="flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-white">Profile completed</span>
               </div>
               <span className="text-sm text-white/50">100%</span>
             </div>
             <div className="p-4 rounded-xl border border-white/5 bg-black/20 flex items-center justify-between">
               <div className="flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="text-white">Next check-in scheduled</span>
               </div>
               <span className="text-sm text-white/50">Tomorrow</span>
             </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
