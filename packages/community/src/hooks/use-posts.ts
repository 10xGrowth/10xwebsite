'use client';

import { useQuery } from '@tanstack/react-query';
import { supabase, useAuth } from '@platform/auth';
import { useAppConfig } from '@platform/config';

export interface PostFilter {
  postType?: string;
  appId?: string;
  includeCrossApp?: boolean;
  visibility?: string;
  limit?: number;
  offset?: number;
  circleId?: string;
}

export function usePosts(filter: PostFilter = {}) {
  const appConfig = useAppConfig();
  const { user } = useAuth();

  return useQuery({
    queryKey: ['posts', appConfig.slug, user?.id, filter],
    queryFn: async () => {
      try {
        // First resolve appId from slug
        const { data: appData, error: appError } = await supabase
          .from('apps')
          .select('id')
          .eq('slug', appConfig.slug)
          .single();

        if (appError) {
          console.error(`[usePosts] Error resolving app slug "${appConfig.slug}":`, appError);
          return [];
        }

        if (!appData) {
          console.warn(`[usePosts] No app found for slug "${appConfig.slug}"`);
          return [];
        }

        let query = supabase
          .from('posts')
          .select(`
            *,
            user:global_profiles!user_id (full_name, avatar_url),
            likes (id, user_id),
            comments (
              id, comment_text, created_at,
              user:global_profiles!user_id (full_name, avatar_url)
            ),
            bookmarks (id, user_id)
          `)
          .eq('visibility', filter.visibility ?? 'public')
          .order('created_at', { ascending: false });

        // Scope to current app, optionally including cross-app posts
        if (filter.includeCrossApp !== false) {
          query = query.or(`app_id.eq.${appData.id},is_cross_app.eq.true`);
        } else {
          query = query.eq('app_id', appData.id);
        }

        if (filter.postType) {
          query = query.eq('post_type', filter.postType);
        }

        if (filter.circleId) {
          query = query.contains('metadata', { circleId: filter.circleId });
        }

        if (filter.limit) {
          query = query.limit(filter.limit);
        }

        if (filter.offset) {
          query = query.range(filter.offset, filter.offset + (filter.limit ?? 20) - 1);
        }

        const { data, error } = await query;

        if (error) {
          console.error('[usePosts] Supabase error fetching posts:', error);
          return [];
        }

        return (data ?? []).map((post: any) => ({
          id: post.id,
          title: post.title,
          description: post.description,
          imageUrl: post.image_url ?? null,
          imageUrls: post.image_urls ?? [],
          linkUrl: post.link_url ?? null,
          postType: post.post_type,
          visibility: post.visibility,
          metadata: post.metadata ?? {},
          isCrossApp: post.is_cross_app,
          slug: post.slug,
          createdAt: post.created_at,
          updatedAt: post.updated_at,
          userId: post.user_id,
          appId: post.app_id,
          user: {
            fullName: post.user?.full_name ?? 'Anonymous',
            avatarUrl: post.user?.avatar_url ?? null,
          },
          likesCount: post.likes?.length ?? 0,
          likes: post.likes ?? [],
          isBookmarked: post.bookmarks?.some((b: any) => b.user_id === user?.id) ?? false,
          commentsCount: post.comments?.length ?? 0,
          comments: (post.comments ?? []).map((c: any) => ({
            id: c.id,
            commentText: c.comment_text,
            createdAt: c.created_at,
            user: {
              fullName: c.user?.full_name ?? 'Anonymous',
              avatarUrl: c.user?.avatar_url ?? null,
            },
          })),
        }));
      } catch (err) {
        console.error('[usePosts] Unexpected error in queryFn:', err);
        return [];
      }
    },
  });
}
