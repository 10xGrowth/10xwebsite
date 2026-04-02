'use client';

import { useState } from 'react';
import { 
  Tabs, TabsContent, TabsList, TabsTrigger 
} from "@platform/ui/components/tabs";
import { 
  useMyPosts, useLikedPosts, useCommentedPosts, useBookmarks, PostCard 
} from "@platform/community";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@platform/ui/components/select";
import { Loader2, FileText, Heart, MessageSquare, Bookmark, Clock, ArrowUpDown, Save } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@platform/ui";

export function ActivityContent({ className }: { className?: string }) {
  const { data: posts, isLoading: loadingPosts } = useMyPosts();
  const { data: likedPosts, isLoading: loadingLikes } = useLikedPosts();
  const { data: commentedPosts, isLoading: loadingComments } = useCommentedPosts();
  const { data: bookmarkedPosts, isLoading: loadingBookmarks } = useBookmarks();
  const { data: draftedPosts, isLoading: loadingDrafts } = useMyPosts({ visibility: 'draft' });

  const [sortBy, setSortBy] = useState<'latest' | 'oldest'>('latest');

  const isLoading = loadingPosts || loadingLikes || loadingComments || loadingBookmarks || loadingDrafts;

  const sortItems = (items: any[]) => {
    if (!items) return [];
    return [...items].sort((a, b) => {
      const dateA = new Date(a.createdAt || a.userComment?.createdAt || 0).getTime();
      const dateB = new Date(b.createdAt || b.userComment?.createdAt || 0).getTime();
      return sortBy === 'latest' ? dateB - dateA : dateA - dateB;
    });
  };

  const sortedPosts = sortItems(posts || []);
  const sortedLikes = sortItems(likedPosts || []);
  const sortedComments = sortItems(commentedPosts || []);
  const sortedBookmarks = sortItems(bookmarkedPosts || []);
  const sortedDrafts = sortItems(draftedPosts || []);

  return (
    <div className={cn("p-6 space-y-8 min-h-screen", className)}>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
            <Clock className="w-3.5 h-3.5" />
            Recent Activity
          </div>
          <h1 className="text-4xl font-extrabold text-foreground tracking-tight font-display">My Activity</h1>
          <p className="text-muted-foreground mt-2 max-w-2xl text-lg">
            Track all your interactions in the 10xGrowth community, including posts, likes, comments, and bookmarks.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4" />
            Sort by:
          </label>
          <Select value={sortBy} onValueChange={(v: any) => setSortBy(v)}>
            <SelectTrigger className="w-[140px] rounded-xl border-border bg-card">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="latest">Latest first</SelectItem>
              <SelectItem value="oldest">Oldest first</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs defaultValue="posts" className="w-full">
        <div className="overflow-x-auto pb-4 -mx-6 px-6 md:mx-0 md:px-0 scrollbar-hide">
          <TabsList className="bg-muted/50 p-1 mb-8 rounded-2xl h-auto flex-nowrap w-fit justify-start border border-border/50">
          <TabsTrigger value="posts" className="gap-2 px-6 py-2.5 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <FileText className="w-4 h-4" />
            Posts ({posts?.length ?? 0})
          </TabsTrigger>
          <TabsTrigger value="likes" className="gap-2 px-6 py-2.5 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Heart className="w-4 h-4" />
            Likes ({likedPosts?.length ?? 0})
          </TabsTrigger>
          <TabsTrigger value="comments" className="gap-2 px-6 py-2.5 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <MessageSquare className="w-4 h-4" />
            Comments ({commentedPosts?.length ?? 0})
          </TabsTrigger>
          <TabsTrigger value="bookmarks" className="gap-2 px-6 py-2.5 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Bookmark className="w-4 h-4" />
            Bookmarks ({bookmarkedPosts?.length ?? 0})
          </TabsTrigger>
          <TabsTrigger value="drafts" className="gap-2 px-6 py-2.5 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Save className="w-4 h-4" />
            Drafts ({draftedPosts?.length ?? 0})
          </TabsTrigger>
        </TabsList>
      </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid gap-6">
            <TabsContent value="posts" className="space-y-6 focus-visible:outline-none focus-visible:ring-0 m-0">
              {sortedPosts.length === 0 ? (
                <EmptyState icon={FileText} title="No posts yet" description="Start sharing your growth journey with the community." />
              ) : (
                sortedPosts.map(post => <PostCard key={post.id} post={post} />)
              )}
            </TabsContent>

            <TabsContent value="likes" className="space-y-6 focus-visible:outline-none focus-visible:ring-0 m-0">
              {sortedLikes.length === 0 ? (
                <EmptyState icon={Heart} title="No likes yet" description="Interact with others' posts to see them here." />
              ) : (
                sortedLikes.map(post => <PostCard key={post.id} post={post} />)
              )}
            </TabsContent>

            <TabsContent value="comments" className="space-y-6 focus-visible:outline-none focus-visible:ring-0 m-0">
              {sortedComments.length === 0 ? (
                <EmptyState icon={MessageSquare} title="No comments yet" description="Join the conversation by commenting on posts." />
              ) : (
                sortedComments.map(post => (
                  <div key={`${post.id}-${post.userComment?.createdAt || Math.random()}`} className="space-y-3">
                    <PostCard post={post} />
                    {post.userComment && (
                      <div className="ml-8 p-4 rounded-2xl bg-muted/40 border border-border text-sm text-foreground/80 relative overflow-hidden group">
                        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary/30 group-hover:bg-primary transition-colors" />
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-primary">Your Comment</span>
                          <span className="text-[10px] text-muted-foreground">{formatDistanceToNow(new Date(post.userComment.createdAt), { addSuffix: true })}</span>
                        </div>
                        <p className="italic leading-relaxed">&ldquo;{post.userComment.text}&rdquo;</p>
                      </div>
                    )}
                  </div>
                ))
              )}
            </TabsContent>

            <TabsContent value="bookmarks" className="space-y-6 focus-visible:outline-none focus-visible:ring-0 m-0">
              {sortedBookmarks.length === 0 ? (
                <EmptyState icon={Bookmark} title="No bookmarks yet" description="Save important posts to find them quickly later." />
              ) : (
                sortedBookmarks.map(post => <PostCard key={post.id} post={post} />)
              )}
            </TabsContent>

            <TabsContent value="drafts" className="space-y-6 focus-visible:outline-none focus-visible:ring-0 m-0">
              {sortedDrafts.length === 0 ? (
                <EmptyState icon={Save} title="No drafts yet" description="Posts you save as drafts will appear here." />
              ) : (
                sortedDrafts.map(post => <PostCard key={post.id} post={post} />)
              )}
            </TabsContent>
          </div>
        )}
      </Tabs>
    </div>
  );
}

function EmptyState({ icon: Icon, title, description }: { icon: any, title: string, description: string }) {
  return (
    <div className="text-center py-24 rounded-[2rem] border border-dashed border-border bg-card/50 backdrop-blur-sm shadow-inner group">
      <div className="w-20 h-20 rounded-3xl bg-muted flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
        <Icon className="h-10 w-10 text-muted-foreground group-hover:text-primary transition-colors" />
      </div>
      <h3 className="text-2xl font-bold mb-3 text-foreground font-display">{title}</h3>
      <p className="text-muted-foreground max-w-sm mx-auto text-base leading-relaxed">
        {description}
      </p>
    </div>
  );
}
