'use client';

import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@platform/auth';
import { getUserLikedPostsAction } from '../server';

export function useLikedPosts() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['my-liked-posts', user?.id],
    enabled: !!user,
    queryFn: async () => {
      if (!user) return [];
      const result = await getUserLikedPostsAction(user.id);
      if (result.success) {
        return result.data || [];
      }
      return [];
    },
  });
}
