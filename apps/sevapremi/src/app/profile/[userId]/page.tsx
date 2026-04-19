import type { Metadata } from 'next';
import { MemberProfilePage } from '@/views/MemberProfilePage';

export const metadata: Metadata = {
  title: 'Changemaker Profile | SevaPremi',
  description: 'View this changemaker\'s profile, circles they lead, support, and follow.',
};

export default async function ProfilePage({ params }: { params: Promise<{ userId: string }> }) {
  const { userId } = await params;
  return <MemberProfilePage userId={userId} />;
}
