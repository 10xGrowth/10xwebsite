import type { Metadata } from 'next';
import AdminResponsesWrapper from './AdminResponsesWrapper';

export const metadata: Metadata = {
  title: 'Admin — Responses',
  robots: { index: false, follow: false },
};

export default function AdminResponsesPage() {
  return <AdminResponsesWrapper />;
}
