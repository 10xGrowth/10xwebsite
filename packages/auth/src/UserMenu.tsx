'use client';

import { useRouter } from "next/navigation";
import Link from "next/link";
import { User, LogOut } from "lucide-react";
import { Button } from "@platform/ui/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@platform/ui/components/dropdown-menu";
import { useAuth } from "./use-auth";
import { useGlobalProfile } from "./use-profile";
import { supabase } from "./supabase";
import { cn } from "@platform/ui";

interface UserMenuProps {
  className?: string;
  unreadCount?: number;
  showNotifications?: boolean;
  notificationsHref?: string;
}

export function UserMenu({ 
  className, 
  unreadCount = 0, 
  showNotifications = false,
  notificationsHref = "/dashboard/notifications" 
}: UserMenuProps) {
  const router = useRouter();
  const { user } = useAuth();
  const { profile } = useGlobalProfile();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  if (!user) {
    return null;
  }

  return (
    <div className={className}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="relative h-10 w-10 rounded-full bg-muted border border-border p-0 hover:bg-muted/80"
          >
            <div className="h-full w-full rounded-full overflow-hidden flex items-center justify-center">
              {(profile as any)?.avatar_url || (profile as any)?.avatarUrl ? (
                <img src={(profile as any)?.avatar_url || (profile as any)?.avatarUrl} alt="Avatar" className="h-full w-full object-cover" />
              ) : (
                <User size={20} className="text-muted-foreground" />
              )}
            </div>
            
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-red-500 border-2 border-background z-10 shadow-sm" />
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56 z-[100] bg-background border border-border shadow-xl" align="end">
          <DropdownMenuLabel className="font-normal border-b pb-2">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">
                {(profile as any)?.fullName || user.user_metadata?.full_name || user.user_metadata?.name || "Profile"}
              </p>
              <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuItem className="cursor-pointer" asChild>
            <Link href="/dashboard">Dashboard</Link>
          </DropdownMenuItem>
          {showNotifications && (
            <DropdownMenuItem className="cursor-pointer flex items-center justify-between" asChild>
              <Link href={notificationsHref}>
                Notifications
                {unreadCount > 0 && (
                  <span className="ml-2 px-1.5 py-0.5 rounded-full bg-red-500 text-[10px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </Link>
            </DropdownMenuItem>
          )}
          <DropdownMenuItem className="cursor-pointer" asChild>
            <Link href="/myprofile">My Profile</Link>
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer" asChild>
            <Link href="/dashboard/billing">Wallet & Billing</Link>
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer" asChild>
            <Link href="/dashboard/settings">Settings</Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onSelect={(e) => {
              e.preventDefault();
              handleLogout();
            }}
            className="text-red-500 focus:text-red-500 cursor-pointer"
          >
            <LogOut className="mr-2 h-4 w-4" />
            <span>Log out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
