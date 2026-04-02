'use client';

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
import { useState } from "react";

export function ActivityContent() {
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
    <div className="p-6 space-y-8 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex-1 min-w-0">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
            <Clock className="w-3.5 h-3.5" />
            Recent Activity
          </div>
          <h1 className="text-3xl font-bold text-foreground">My Activity</h1>
          <p className="text-muted-foreground mt-2 max-w-2xl text-sm md:text-base leading-relaxed">
            Track all your interactions in the community, including posts you&apos;ve shared, liked, commented on, or saved for later.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto bg-muted/30 p-1.5 rounded-xl border border-border/50">
          <label className="text-xs font-medium text-muted-foreground whitespace-nowrap">Sort by:</label>
          <Select value={sortBy} onValueChange={(v: any) => setSortBy(v)}>
            <SelectTrigger className="w-[130px] h-9 text-xs">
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
          <TabsList className="bg-muted/40 p-1 mb-8 w-fit justify-start border border-border/50">
          <TabsTrigger value="posts" className="gap-2">
            <FileText className="w-4 h-4" />
            Posts ({posts?.length ?? 0})
          </TabsTrigger>
          <TabsTrigger value="likes" className="gap-2">
            <Heart className="w-4 h-4" />
            Likes ({likedPosts?.length ?? 0})
          </TabsTrigger>
          <TabsTrigger value="comments" className="gap-2">
            <MessageSquare className="w-4 h-4" />
            Comments ({commentedPosts?.length ?? 0})
          </TabsTrigger>
          <TabsTrigger value="bookmarks" className="gap-2">
            <Bookmark className="w-4 h-4" />
            Bookmarks ({bookmarkedPosts?.length ?? 0})
          </TabsTrigger>
          <TabsTrigger value="drafts" className="gap-2">
            <Save className="w-4 h-4" />
            Drafts ({draftedPosts?.length ?? 0})
          </TabsTrigger>
        </TabsList>
      </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <>
            <TabsContent value="posts" className="space-y-4 focus-visible:outline-none focus-visible:ring-0">
              {sortedPosts.length === 0 ? (
                <EmptyState icon={FileText} title="No posts yet" description="You haven't shared any posts in the community yet." />
              ) : (
                sortedPosts.map(post => <PostCard key={post.id} post={post} />)
              )}
            </TabsContent>

            <TabsContent value="likes" className="space-y-4 focus-visible:outline-none focus-visible:ring-0">
              {sortedLikes.length === 0 ? (
                <EmptyState icon={Heart} title="No likes yet" description="Posts you like will show up here." />
              ) : (
                sortedLikes.map(post => <PostCard key={post.id} post={post} />)
              )}
            </TabsContent>

            <TabsContent value="comments" className="space-y-4 focus-visible:outline-none focus-visible:ring-0">
              {sortedComments.length === 0 ? (
                <EmptyState icon={MessageSquare} title="No comments yet" description="Posts you've commented on will be listed here." />
              ) : (
                sortedComments.map(post => (
                  <div key={`${post.id}-${post.userComment?.createdAt || Math.random()}`} className="space-y-2">
                    <PostCard post={post} />
                    {post.userComment && (
                      <div className="ml-8 p-3 rounded-xl bg-muted/30 border border-border text-xs text-muted-foreground relative overflow-hidden">
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary/20" />
                        <div className="flex justify-between mb-1.5 font-medium text-[10px] uppercase tracking-wider text-primary">
                          <span>Your Comment</span>
                          <span>{formatDistanceToNow(new Date(post.userComment.createdAt), { addSuffix: true })}</span>
                        </div>
                        <p className="italic underline-offset-2">&ldquo;{post.userComment.text}&rdquo;</p>
                      </div>
                    )}
                  </div>
                ))
              )}
            </TabsContent>

            <TabsContent value="bookmarks" className="space-y-4 focus-visible:outline-none focus-visible:ring-0">
              {sortedBookmarks.length === 0 ? (
                <EmptyState icon={Bookmark} title="No bookmarks yet" description="Save posts for later and find them easily here." />
              ) : (
                sortedBookmarks.map(post => <PostCard key={post.id} post={post} />)
              )}
            </TabsContent>

            <TabsContent value="drafts" className="space-y-4 focus-visible:outline-none focus-visible:ring-0">
              {sortedDrafts.length === 0 ? (
                <EmptyState icon={Save} title="No drafts yet" description="Posts you save as drafts will appear here." />
              ) : (
                sortedDrafts.map(post => <PostCard key={post.id} post={post} />)
              )}
            </TabsContent>
          </>
        )}
      </Tabs>
    </div>
  );
}

function EmptyState({ icon: Icon, title, description }: { icon: any, title: string, description: string }) {
  return (
    <div className="text-center py-20 rounded-3xl border border-dashed border-border bg-card/50 backdrop-blur-sm">
      <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-6">
        <Icon className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="text-xl font-bold mb-2 text-foreground">{title}</h3>
      <p className="text-muted-foreground max-w-xs mx-auto text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}
