'use client';

import { useEffect, useState } from "react";
import { useAuth } from "@platform/auth";
import { PostCard } from "@platform/community";
import { getUserBookmarksAction } from "@platform/community/server";
import { Loader2 } from "lucide-react";

export default function BookmarksWrapper() {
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
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Bookmarks</h1>
          <p className="text-muted-foreground mt-1">Posts you've saved for later.</p>
        </div>
      </div>

      {bookmarks.length === 0 ? (
        <div className="bg-card border border-border rounded-2xl p-12 text-center">
          <div className="max-w-md mx-auto">
            <h3 className="text-xl font-semibold mb-2">No bookmarks yet</h3>
            <p className="text-muted-foreground mb-6">
              When you find a post you like in the community feed, click the bookmark icon to save it here.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {bookmarks.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
