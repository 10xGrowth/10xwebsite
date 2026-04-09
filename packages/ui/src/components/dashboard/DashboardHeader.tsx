'use client';

import { User, ChevronDown } from "lucide-react";
import { cn } from "../../index";
import { useAppConfig } from "@platform/config";

interface DashboardHeaderProps {
  className?: string;
  activeProfileTitle?: string;
  description?: string;
  showProfile?: boolean;
  profileSwitcher?: React.ReactNode;
  headerActions?: React.ReactNode;
}

export function DashboardHeader({
  className,
  activeProfileTitle = "Global Profile",
  description = "Manage your profiles, track progress, and configure settings.",
  showProfile = true,
  profileSwitcher,
  headerActions,
}: DashboardHeaderProps) {
  const config = useAppConfig();

  return (
    <header className={cn("sticky top-0 z-30 bg-card/80 backdrop-blur-md border-b border-border py-5 px-6 flex items-center justify-between", className)}>
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
      </div>

      <div className="flex items-center gap-4">
        {headerActions}
        
        {showProfile && (
        profileSwitcher ? profileSwitcher : (
          <div className="flex items-center gap-4 bg-muted/50 px-4 py-2 rounded-xl border border-border hover:bg-muted transition-colors cursor-pointer group">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <User className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Active Profile</span>
              <span className="text-sm font-semibold text-foreground flex items-center group-hover:text-primary transition-colors">
                {activeProfileTitle}
              </span>
            </div>
            <ChevronDown className="w-4 h-4 text-muted-foreground ml-2" />
          </div>
        )
      )}
      </div>
    </header>
  );
}
