'use client';

import { useQuery } from '@tanstack/react-query';
import { useAuth, supabase } from '@platform/auth';
import { useAppConfig } from '@platform/config';
import { getUserBookmarksAction } from '../server';

export function useBookmarks() {
  const { user } = useAuth();
  const appConfig = useAppConfig();

  return useQuery({
    queryKey: ['my-bookmarks', appConfig.slug, user?.id],
    enabled: !!user,
    queryFn: async () => {
      if (!user) return [];

      const { data: appData } = await supabase
        .from('apps')
        .select('id')
        .eq('slug', appConfig.slug)
        .single();

      if (!appData) return [];

      const result = await getUserBookmarksAction(user.id, appData.id);
      if (result.success) {
        return result.data || [];
      }
      return [];
    },
  });
}
