'use client';

import { useAppConfig } from "@platform/config";
import { LayoutDashboard, UserCircle, CreditCard, Settings, FileText, Bookmark, Clock, Route, Bell } from "lucide-react";

export function useDashboardMenu() {
  const { slug } = useAppConfig();

  const baseMenu = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    ...(slug === 'sasarjan' || slug === '10xgrowth' || slug === 'sevapremi' ? [
      { name: 'My Activity', href: '/dashboard/activity', icon: Clock },
    ] : []),
    ...(slug === 'sasarjan' ? [
      { name: 'My Posts', href: '/dashboard/my-posts', icon: FileText },
      { name: 'Notifications', href: '/dashboard/notifications', icon: Bell },
    ] : []),
    ...(slug === '10xgrowth' ? [
      { name: 'My Posts', href: '/dashboard/my-posts', icon: FileText },
    ] : []),
    { name: 'Profile', href: '/myprofile', icon: UserCircle },
    { name: 'Billing', href: '/dashboard/billing', icon: CreditCard },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  ];

  return baseMenu;
}
