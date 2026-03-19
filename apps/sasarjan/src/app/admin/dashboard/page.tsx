import type { Metadata } from 'next';
import AdminDashboardWrapper from './AdminDashboardWrapper';

export const metadata: Metadata = {
  title: 'Admin Dashboard',
  robots: { index: false, follow: false },
};

export default function AdminDashboardPage() {
  return <AdminDashboardWrapper />;
}
