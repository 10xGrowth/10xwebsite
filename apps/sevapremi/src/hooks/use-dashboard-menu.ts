'use client';

import { LayoutDashboard, UserCircle, CreditCard, Settings, FileText, Users, Clock, Mic } from 'lucide-react';

export function useDashboardMenu() {
  return [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'My Activity', href: '/dashboard/activity', icon: Clock },
    { name: 'My Interview', href: '/dashboard/my-interview', icon: Mic },
    { name: 'My Circles', href: '/dashboard/my-circles', icon: Users },
    { name: 'My Posts', href: '/dashboard/my-posts', icon: FileText },
    { name: 'Profile', href: '/myprofile', icon: UserCircle },
    { name: 'Billing', href: '/dashboard/billing', icon: CreditCard },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  ];
}
