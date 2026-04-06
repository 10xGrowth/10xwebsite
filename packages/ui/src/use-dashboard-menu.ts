'use client';

import { useAppConfig } from "@platform/config";
import { LayoutDashboard, UserCircle, CreditCard, Settings, FileText, Bookmark, Clock, Route } from "lucide-react";

export function useDashboardMenu() {
  const { slug } = useAppConfig();

  const baseMenu = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    ...(slug === 'sasarjan' || slug === '10xgrowth' || slug === 'sevapremi' ? [
      { name: 'My Activity', href: '/dashboard/activity', icon: Clock },
    ] : []),
    ...(slug === 'sasarjan' || slug === '10xgrowth' ? [
      { name: 'My Posts', href: '/dashboard/my-posts', icon: FileText },
    ] : []),
    ...(slug === 'sasarjan' ? [
      // { name: 'My Journeys', href: '/dashboard/my-journeys', icon: Route },
      // { name: 'Bookmarks', href: '/dashboard/bookmarks', icon: Bookmark },
    ] : []),
    { name: 'Profile', href: '/myprofile', icon: UserCircle },
    { name: 'Billing', href: '/dashboard/billing', icon: CreditCard },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  ];

  return baseMenu;
}
