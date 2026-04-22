'use client';

import {
  LayoutDashboard,
  UserCircle,
  CreditCard,
  Settings,
  FileText,
  Users,
  Clock,
  Shield,
  Search,
  PlusCircle,
  Bell,
} from 'lucide-react';
import { useGlobalProfile } from '@platform/auth';

export function useDashboardMenu() {
  const { profile } = useGlobalProfile();

  const items = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'My Profile', href: '/dashboard/myprofile', icon: UserCircle },
    {
      name: 'Circles',
      href: '/dashboard/my-circles',
      icon: Users,
      children: [
        { name: 'My Circles', href: '/dashboard/my-circles', icon: Users },
        { name: 'Browse All', href: '/circles', icon: Search },
        { name: 'Start a Circle', href: '/circles/create', icon: PlusCircle },
      ],
    },
    { name: 'My Activity', href: '/dashboard/activity', icon: Clock },
    { name: 'My Posts', href: '/dashboard/my-posts', icon: FileText },
    { name: 'Notifications', href: '/dashboard/notifications', icon: Bell },
    { name: 'Billing', href: '/dashboard/billing', icon: CreditCard },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  ];

  if (profile?.isAdmin) {
    items.push({ name: 'Superadmin', href: '/dashboard/admin', icon: Shield });
  }

  return items;
}
