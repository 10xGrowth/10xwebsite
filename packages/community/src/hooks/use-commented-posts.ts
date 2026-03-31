'use client';

import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@platform/auth';
import { getUserCommentsAction } from '../server';

export function useCommentedPosts() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['my-commented-posts', user?.id],
    enabled: !!user,
    queryFn: async () => {
      if (!user) return [];
      const result = await getUserCommentsAction(user.id);
      if (result.success) {
        return result.data || [];
      }
      return [];
    },
  });
}
