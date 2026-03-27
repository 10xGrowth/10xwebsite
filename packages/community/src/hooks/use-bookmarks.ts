'use client';

import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@platform/auth';
import { getUserBookmarksAction } from '../server';

export function useBookmarks() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['my-bookmarks', user?.id],
    enabled: !!user,
    queryFn: async () => {
      if (!user) return [];
      const result = await getUserBookmarksAction(user.id);
      if (result.success) {
        return result.data || [];
      }
      return [];
    },
  });
}
