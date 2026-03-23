'use client';

import { useEffect, useState } from "react";
import { useAuth } from "@platform/auth";
import { PostCard } from "@platform/community";
import { getUserBookmarksAction } from "@platform/community/server";
import { Loader2, Bookmark } from "lucide-react";

export function BookmarksContent() {
  const { user } = useAuth();
  const [bookmarks, setBookmarks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBookmarks() {
      if (!user) return;
      setLoading(true);
      const result = await getUserBookmarksAction(user.id);
      if (result.success) {
        setBookmarks(result.data || []);
      }
      setLoading(false);
    }
    fetchBookmarks();
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Bookmarks</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {bookmarks.length} post{bookmarks.length !== 1 ? 's' : ''} saved for later
          </p>
        </div>
      </div>

      {/* Bookmarks list */}
      {bookmarks.length === 0 ? (
        <div className="text-center py-16 rounded-2xl border border-dashed border-border bg-card/50">
          <div className="max-w-md mx-auto px-4">
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Bookmark className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-foreground">No bookmarks yet</h3>
            <p className="text-sm text-muted-foreground mb-6">
              When you find a post you like in the community feed, click the bookmark icon to save it here for quick access.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {bookmarks.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
