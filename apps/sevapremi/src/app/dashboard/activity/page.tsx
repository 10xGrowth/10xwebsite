import type { Metadata } from 'next';
import { ActivityContent } from '@/components/dashboard/ActivityContent';

export const metadata: Metadata = {
  title: 'My Activity | SevaPremi',
  description: 'View your posts, likes, comments, bookmarks, and joined circles.',
};

export default function ActivityPage() {
  return <ActivityContent />;
}
