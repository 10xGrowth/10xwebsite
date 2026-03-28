'use client';

import { useQuery } from '@tanstack/react-query';
import { supabase, useAuth } from '@platform/auth';
import { useAppConfig } from '@platform/config';

export function usePostDetail(postId: string) {
  const { user } = useAuth();
  const { slug } = useAppConfig();

  return useQuery({
    queryKey: ['post-detail', postId, slug, user?.id],
    queryFn: async () => {
      const { data: post, error } = await supabase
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
        .eq('id', postId)
        .single();

      if (error) throw error;
      if (!post) return null;

      const isBookmarked = user
        ? (post.bookmarks ?? []).some((b: any) => b.user_id === user.id)
        : false;

      return {
        id: post.id,
        userId: post.user_id,
        title: post.title,
        description: post.description,
        imageUrl: post.image_url,
        linkUrl: post.link_url,
        postType: post.post_type,
        metadata: post.metadata ?? {},
        visibility: post.visibility,
        responsesEnabled: post.responses_enabled,
        responsesCount: post.responses_count,
        isJourney: post.is_journey,
        likesCount: post.likes_count,
        commentsCount: post.comments_count,
        createdAt: post.created_at,
        user: {
          fullName: (post as any).user?.full_name ?? 'Unknown',
          avatarUrl: (post as any).user?.avatar_url ?? null,
        },
        comments: (post.comments ?? []).map((c: any) => ({
          id: c.id,
          commentText: c.comment_text,
          createdAt: c.created_at,
          user: {
            fullName: c.user?.full_name ?? 'Unknown',
            avatarUrl: c.user?.avatar_url ?? null,
          },
        })),
        likes: post.likes ?? [],
        isBookmarked,
      };
    },
    enabled: !!postId,
  });
}
