'use client';

import { AdminShell } from '@/components/admin/AdminShell';
import { AdminUsersTable } from '@/components/admin/AdminUsersTable';

export default function AdminUsersWrapper() {
  return (
    <AdminShell active="users">
      <AdminUsersTable />
    </AdminShell>
  );
}
