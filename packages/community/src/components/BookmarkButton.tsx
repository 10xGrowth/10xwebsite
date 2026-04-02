'use client';

import { useState, useEffect } from 'react';
import { Bookmark } from 'lucide-react';
import { toggleBookmarkAction } from '../actions/bookmark-actions';
import { useAuth } from '@platform/auth';
import { useQueryClient } from '@platform/ui';

interface BookmarkButtonProps {
  postId: string;
  initialBookmarked?: boolean;
}

export function BookmarkButton({ postId, initialBookmarked = false }: BookmarkButtonProps) {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [bookmarked, setBookmarked] = useState(initialBookmarked);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setBookmarked(initialBookmarked);
  }, [initialBookmarked]);

  const handleClick = async () => {
    if (!user) return;
    setBookmarked((prev: boolean) => !prev);
    setLoading(true);
    const result = await toggleBookmarkAction(postId, user.id, {
      fullName: user.user_metadata?.full_name || 'Anonymous',
      email: user.email || ''
    });
    if (!result.success) {
      setBookmarked((prev: boolean) => !prev); // revert
    } else {
      queryClient.invalidateQueries({ queryKey: ['my-bookmarks', user?.id] });
    }
    setLoading(false);
  };

  return (
    <button
      onClick={handleClick}
      disabled={loading || !user}
      className={`p-2 rounded-lg transition-colors ${
        bookmarked
          ? 'text-primary bg-primary/10'
          : 'text-muted-foreground hover:text-primary hover:bg-primary/10'
      } disabled:opacity-40`}
      aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark post'}
    >
      <Bookmark className={`h-4 w-4 ${bookmarked ? 'fill-current' : ''}`} />
    </button>
  );
}
