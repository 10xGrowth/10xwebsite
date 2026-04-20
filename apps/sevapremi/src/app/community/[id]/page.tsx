'use client';

import { useParams, useRouter } from 'next/navigation';
import { PostDetail } from '@platform/community';

export default function PostDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <PostDetail postId={id} onBack={() => router.push('/community')} />
    </div>
  );
}
