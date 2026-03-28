'use client';

import { useQuery } from '@tanstack/react-query';
import { supabase, useAuth } from '@platform/auth';
import { useAppConfig } from '@platform/config';

export function useMyJourneys(stageFilter?: string) {
  const { user } = useAuth();
  const { slug } = useAppConfig();

  return useQuery({
    queryKey: ['my-journeys', user?.id, slug, stageFilter],
    queryFn: async () => {
      if (!user) return [];

      const { data: appData } = await supabase
        .from('apps')
        .select('id')
        .eq('slug', slug)
        .single();

      if (!appData) return [];

      // Fetch posts that are journeys, belonging to this user and app
      let query = supabase
        .from('posts')
        .select(`
          *,
          post_journeys (id, stage, created_at, updated_at)
        `)
        .eq('user_id', user.id)
        .eq('app_id', appData.id)
        .eq('is_journey', true)
        .order('updated_at', { ascending: false });

      const { data, error } = await query;
      if (error) throw error;

      const journeys = (data ?? []).map((post: any) => {
        const journey = Array.isArray(post.post_journeys)
          ? post.post_journeys[0]
          : post.post_journeys;
        return {
          postId: post.id,
          journeyId: journey?.id ?? null,
          title: post.title,
          description: post.description,
          postType: post.post_type,
          stage: journey?.stage ?? 'draft',
          responsesCount: post.responses_count ?? 0,
          likesCount: post.likes_count ?? 0,
          commentsCount: post.comments_count ?? 0,
          createdAt: post.created_at,
          updatedAt: journey?.updated_at ?? post.updated_at,
        };
      });

      if (stageFilter && stageFilter !== 'all') {
        return journeys.filter((j: any) => j.stage === stageFilter);
      }

      return journeys;
    },
    enabled: !!user,
  });
}

export function useJourneyDetail(postId: string) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['journey-detail', postId, user?.id],
    queryFn: async () => {
      if (!user) return null;

      // Fetch journey
      const { data: journey, error: jErr } = await supabase
        .from('post_journeys')
        .select('*')
        .eq('post_id', postId)
        .single();

      if (jErr || !journey) return null;

      // Fetch updates
      const { data: updates, error: uErr } = await supabase
        .from('journey_updates')
        .select('*')
        .eq('journey_id', journey.id)
        .order('created_at', { ascending: true });

      return {
        ...journey,
        updates: updates ?? [],
      };
    },
    enabled: !!postId && !!user,
  });
}
