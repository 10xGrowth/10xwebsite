'use client';

import { useQuery } from '@tanstack/react-query';
import { supabase, useAuth } from '@platform/auth';

export interface PostResponsesFilter {
  postId: string;
  status?: 'pending' | 'confirmed' | 'cancelled';
}

export function usePostResponses(filter: PostResponsesFilter) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['post-responses', filter.postId, filter.status, user?.id],
    queryFn: async () => {
      let query = supabase
        .from('post_responses')
        .select('*')
        .eq('post_id', filter.postId)
        .order('created_at', { ascending: false });

      if (filter.status) {
        query = query.eq('status', filter.status);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data ?? [];
    },
    enabled: !!filter.postId && !!user,
  });
}

export function useHasResponded(postId: string) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['has-responded', postId, user?.id],
    queryFn: async () => {
      if (!user) return false;
      const { data } = await supabase
        .from('post_responses')
        .select('id')
        .eq('post_id', postId)
        .eq('user_id', user.id)
        .maybeSingle();
      return !!data;
    },
    enabled: !!postId && !!user,
  });
}
