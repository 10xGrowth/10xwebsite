'use client';

import { User, ChevronDown, Check, Loader2 } from "lucide-react";
import { cn } from "@platform/ui";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@platform/ui/components/dropdown-menu";
import { useUserProfiles } from "./use-profile";
import { Button } from "@platform/ui/components/button";

interface ProfileSwitcherProps {
  className?: string;
}

export function ProfileSwitcher({ className }: ProfileSwitcherProps) {
  const { profiles, activeProfile, setActiveProfileId, loading } = useUserProfiles();

  if (loading && profiles.length === 0) {
    return (
      <div className={cn("flex items-center gap-4 bg-muted/50 px-4 py-2 rounded-xl border border-border outline-none", className)}>
        <Loader2 className="w-5 h-5 animate-spin text-primary" />
        <span className="text-sm font-medium">Loading profiles...</span>
      </div>
    );
  }

  return (
    <div className={className}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            variant="ghost" 
            className="flex items-center gap-4 bg-muted/50 px-4 py-2 h-auto rounded-xl border border-border hover:bg-muted transition-colors cursor-pointer group outline-none"
          >
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <User className="w-5 h-5" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider leading-none mb-1">Active Profile</span>
              <span className="text-sm font-semibold text-foreground flex items-center group-hover:text-primary transition-colors leading-none">
                {activeProfile?.title ?? "Global Profile"}
              </span>
            </div>
            <ChevronDown className="w-4 h-4 text-muted-foreground ml-2" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-64" align="end" forceMount>
          <DropdownMenuLabel>Switch Profile</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {profiles.map((profile) => (
            <DropdownMenuItem
              key={profile.id}
              onClick={() => setActiveProfileId(profile.id)}
              className="flex items-center justify-between cursor-pointer py-3"
            >
              <div className="flex flex-col">
                <span className="font-medium text-sm">{profile.title}</span>
                <span className="text-xs text-muted-foreground">{profile.profile_type?.label}</span>
              </div>
              {activeProfile?.id === profile.id && (
                <Check className="w-4 h-4 text-primary" />
              )}
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-primary font-medium cursor-pointer py-3" asChild>
            <a href="/dashboard/settings">Manage Profiles</a>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
