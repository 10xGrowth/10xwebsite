import type { Metadata } from 'next';
import SuperadminDashboardView from '@/views/SuperadminDashboardView';

export const metadata: Metadata = {
  title: 'Superadmin Dashboard | SevaPremi',
  description: 'Search users, edit profiles, and manage changemaker public pages.',
};

export default function SuperadminDashboardPage() {
  return <SuperadminDashboardView />;
}
