'use client';

import {
  LayoutDashboard,
  UserCircle,
  CreditCard,
  Settings,
  FileText,
  Users,
  Clock,
  Mic,
  Shield,
  Bell,
} from 'lucide-react';
import { useGlobalProfile } from '@platform/auth';

export function useDashboardMenu() {
  const { profile } = useGlobalProfile();

  const items = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'My Activity', href: '/dashboard/activity', icon: Clock },
    { name: 'My Interview', href: '/dashboard/my-interview', icon: Mic },
    { name: 'My Circles', href: '/dashboard/my-circles', icon: Users },
    { name: 'My Posts', href: '/dashboard/my-posts', icon: FileText },
    { name: 'Notifications', href: '/dashboard/notifications', icon: Bell },
    { name: 'Profile', href: '/myprofile', icon: UserCircle },
    { name: 'Billing', href: '/dashboard/billing', icon: CreditCard },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  ];

  if (profile?.isAdmin) {
    items.push({ name: 'Superadmin', href: '/dashboard/admin', icon: Shield });
  }

  return items;
}
