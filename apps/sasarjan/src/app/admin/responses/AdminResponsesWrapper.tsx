'use client';

import { AdminShell } from '@/components/admin/AdminShell';
import { AdminResponsesTable } from '@/components/admin/AdminResponsesTable';

export default function AdminResponsesWrapper() {
  return (
    <AdminShell active="responses">
      <AdminResponsesTable />
    </AdminShell>
  );
}
