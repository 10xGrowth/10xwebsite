'use client';

import { useEffect, useState } from "react";
import { useAuth } from "@platform/auth";
import { PostCard } from "@platform/community";
import { getUserBookmarksAction } from "@platform/community/server";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@platform/ui/components/select";
import { Loader2, Bookmark, ArrowUpDown, Clock } from "lucide-react";
import { cn } from "@platform/ui";

export function BookmarksContent({ className }: { className?: string }) {
  const { user } = useAuth();
  const [bookmarks, setBookmarks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'latest' | 'oldest'>('latest');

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

  const sortedBookmarks = [...(bookmarks || [])].sort((a, b) => {
    const dateA = new Date(a.createdAt || 0).getTime();
    const dateB = new Date(b.createdAt || 0).getTime();
    return sortBy === 'latest' ? dateB - dateA : dateA - dateB;
  });

  return (
    <div className={cn("p-6 space-y-8 min-h-screen", className)}>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
            <Bookmark className="w-3.5 h-3.5" />
            Saved for Later
          </div>
          <h1 className="text-4xl font-extrabold text-foreground tracking-tight font-display">My Bookmarks</h1>
          <p className="text-muted-foreground mt-2 max-w-2xl text-lg">
            Access all the posts you&apos;ve saved from the 10xGrowth community for quick reference and learning.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4" />
            Sort by:
          </label>
          <Select value={sortBy} onValueChange={(v: any) => setSortBy(v)}>
            <SelectTrigger className="w-[140px] rounded-xl border-border bg-card h-11">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="latest">Latest first</SelectItem>
              <SelectItem value="oldest">Oldest first</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-24">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
        </div>
      ) : (
        <div className="grid gap-6">
          {sortedBookmarks.length === 0 ? (
            <div className="text-center py-24 rounded-[2rem] border border-dashed border-border bg-card/50 backdrop-blur-sm shadow-inner group">
              <div className="w-20 h-20 rounded-3xl bg-muted flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Bookmark className="h-10 w-10 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground font-display">No bookmarks yet</h3>
              <p className="text-muted-foreground max-w-sm mx-auto text-base leading-relaxed">
                When you find an insightful post in the community, click the bookmark icon to save it here for later.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {sortedBookmarks.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
