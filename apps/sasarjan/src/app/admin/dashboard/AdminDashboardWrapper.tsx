'use client';

import { AdminShell } from '@/components/admin/AdminShell';
import { AdminAnalytics } from '@/components/admin/AdminAnalytics';

export default function AdminDashboardWrapper() {
  return (
    <AdminShell active="dashboard">
      <AdminAnalytics />
    </AdminShell>
  );
}
