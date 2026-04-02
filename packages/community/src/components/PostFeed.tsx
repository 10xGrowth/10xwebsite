'use client';

import { useState } from 'react';
import { getFeatureConfig, useAppConfig } from '@platform/config';
import { usePosts } from '../hooks/use-posts';
import { PostCard } from './PostCard';
import { PostTypeFilter } from './PostTypeFilter';
import { CreatePost } from './CreatePost';
import { PostSkeleton } from './PostSkeleton';
import type { PostType } from '@platform/db';

interface PostFeedProps {
  showCreate?: boolean;
  initialPostType?: PostType | 'all';
}

export function PostFeed({ showCreate = true, initialPostType = 'all' }: PostFeedProps) {
  const appConfig = useAppConfig();
  const communityConfig = getFeatureConfig(appConfig, 'community');
  const [selectedType, setSelectedType] = useState<PostType | 'all'>(initialPostType);
  const availablePostTypes = communityConfig.allowedPostTypes as PostType[] | undefined;

  const { data: posts, isLoading, error } = usePosts({
    postType: selectedType === 'all' ? undefined : selectedType,
    includeCrossApp: communityConfig.allowCrossApp,
  });

  return (
    <div className="space-y-6">
      {showCreate && <CreatePost />}

      <PostTypeFilter
        selected={selectedType}
        onChange={setSelectedType}
        available={availablePostTypes}
      />

      {isLoading && (
        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <PostSkeleton key={i} />
          ))}
        </div>
      )}

      {error && (
        <div className="text-center py-12 text-sm text-destructive">
          Failed to load posts. Please try again.
        </div>
      )}

      {!isLoading && !error && posts && posts.length === 0 && (
        <div className="text-center py-16 rounded-2xl border border-dashed border-border">
          <p className="text-muted-foreground text-sm">Nothing shared yet. Be the first!</p>
        </div>
      )}

      <div className="space-y-4">
        {(posts ?? []).map((post: any) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
