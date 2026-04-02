'use client';

import { useQuery } from '@tanstack/react-query';
import { useAuth, supabase } from '@platform/auth';
import { useAppConfig } from '@platform/config';
import { getUserCommentsAction } from '../server';

export function useCommentedPosts() {
  const { user } = useAuth();
  const appConfig = useAppConfig();

  return useQuery({
    queryKey: ['my-commented-posts', appConfig.slug, user?.id],
    enabled: !!user,
    queryFn: async () => {
      if (!user) return [];

      const { data: appData } = await supabase
        .from('apps')
        .select('id')
        .eq('slug', appConfig.slug)
        .single();

      if (!appData) return [];

      const result = await getUserCommentsAction(user.id, appData.id);
      if (result.success) {
        return result.data || [];
      }
      return [];
    },
  });
}
