import type { Metadata } from 'next';
import AdminUsersWrapper from './AdminUsersWrapper';

export const metadata: Metadata = {
  title: 'Admin — Users',
  robots: { index: false, follow: false },
};

export default function AdminUsersPage() {
  return <AdminUsersWrapper />;
}
