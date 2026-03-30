'use client';

import { useQuery } from '@tanstack/react-query';
import { supabase, useAuth } from '@platform/auth';
import { useAppConfig } from '@platform/config';
import type { PostType } from '@platform/db';

export interface MyPostsFilter {
  postType?: PostType | 'all';
  limit?: number;
  visibility?: string;
}

export function useMyPosts(filter: MyPostsFilter = {}) {
  const appConfig = useAppConfig();
  const { user } = useAuth();

  return useQuery({
    queryKey: ['my-posts', appConfig.slug, user?.id, filter],
    enabled: !!user,
    queryFn: async () => {
      if (!user) return [];

      const { data: appData } = await supabase
        .from('apps')
        .select('id')
        .eq('slug', appConfig.slug)
        .single();

      if (!appData) return [];

      let query = supabase
        .from('posts')
        .select(`
          *,
          user:global_profiles!user_id(full_name, avatar_url),
          likes(id, user_id),
          bookmarks(id, user_id),
          comments(id, comment_text, created_at, user:global_profiles!user_id(full_name, avatar_url))
        `)
        .eq('user_id', user.id)
        .eq('app_id', appData.id)
        .order('created_at', { ascending: false });

      if (filter.postType && filter.postType !== 'all') {
        query = query.eq('post_type', filter.postType);
      }

      if (filter.visibility) {
        query = query.eq('visibility', filter.visibility);
      } else {
        query = query.eq('visibility', 'public');
      }

      if (filter.limit) {
        query = query.limit(filter.limit);
      }

      const { data, error } = await query;

      if (error) {
        console.error('Error fetching my posts:', error);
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
        likesCount: post.likes?.length ?? 0,
        commentsCount: post.comments?.length ?? 0,
        user: {
          fullName: post.user?.full_name ?? 'Anonymous',
          avatarUrl: post.user?.avatar_url ?? null,
        },
        likes: post.likes ?? [],
        isBookmarked: post.bookmarks?.some((b: any) => b.user_id === user?.id) ?? false,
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
    },
  });
}
