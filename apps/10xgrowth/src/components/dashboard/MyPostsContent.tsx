'use client';

import { useState } from 'react';
import { useQueryClient } from '@platform/ui';
import { useMyPosts, EditPostDialog, getPostTypeConfig, POST_TYPE_CONFIGS } from '@platform/community';
import { useToast } from '@platform/ui';
import { deletePostAction } from '@platform/community/server';
import { formatDistanceToNow } from 'date-fns';
import { Trash2, ThumbsUp, MessageSquare, PenSquare, Pencil, ExternalLink, ArrowUpDown, Loader2, Clock } from 'lucide-react';
import { Button } from '@platform/ui/components/button';
import { Badge } from '@platform/ui/components/badge';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@platform/ui/components/alert-dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@platform/ui/components/select";
import type { PostType } from '@platform/db';
import Link from 'next/link';
import { cn } from "@platform/ui";

const ALL_TYPES = [{ value: 'all', label: 'All' }, ...POST_TYPE_CONFIGS.map(c => ({ value: c.value, label: c.label }))];

export function MyPostsContent({ className }: { className?: string }) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedType, setSelectedType] = useState<PostType | 'all'>('all');
  const [sortBy, setSortBy] = useState<'latest' | 'oldest'>('latest');
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [editingPost, setEditingPost] = useState<any>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const { data: posts, isLoading } = useMyPosts({
    postType: selectedType === 'all' ? undefined : selectedType,
  });

  const handleDelete = async () => {
    if (!pendingDeleteId) return;
    const id = pendingDeleteId;
    setPendingDeleteId(null);
    setDeletingId(id);

    // Optimistic remove
    queryClient.setQueriesData(
      { queryKey: ['my-posts'], exact: false },
      (old: any) => Array.isArray(old) ? old.filter((p: any) => p.id !== id) : old
    );

    const result = await deletePostAction(id);
    if (result.success) {
      toast({ title: 'Post deleted', description: 'Your post has been removed.' });
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.error || 'Failed to delete post.' });
      queryClient.invalidateQueries({ queryKey: ['my-posts'] });
    }
    setDeletingId(null);
  };

  const sortedPosts = [...(posts || [])].sort((a, b) => {
    const dateA = new Date(a.createdAt || 0).getTime();
    const dateB = new Date(b.createdAt || 0).getTime();
    return sortBy === 'latest' ? dateB - dateA : dateA - dateB;
  });

  return (
    <div className={cn("p-6 space-y-8 min-h-screen", className)}>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-foreground tracking-tight font-display">My Posts</h1>
          <p className="text-muted-foreground mt-2 text-lg">
            {posts?.length ?? 0} post{(posts?.length ?? 0) !== 1 ? 's' : ''} published in the community
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/community">
            <Button className="gap-2 rounded-xl h-11 px-6 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all active:scale-95">
              <PenSquare className="h-4 w-4" />
              New Post
            </Button>
          </Link>

          <div className="h-10 w-px bg-border hidden md:block mx-2" />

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

      {/* Type filter */}
      <div className="flex flex-wrap gap-2 p-1 bg-muted/30 rounded-2xl w-fit">
        {ALL_TYPES.map((t) => (
          <button
            key={t.value}
            onClick={() => setSelectedType(t.value as PostType | 'all')}
            className={cn(
              "px-5 py-2 rounded-xl text-sm font-bold transition-all duration-200 font-display",
              selectedType === t.value
                ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-105'
                : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="flex justify-center py-24">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
        </div>
      )}

      {/* Empty state */}
      {!isLoading && (!posts || posts.length === 0) && (
        <div className="text-center py-24 rounded-[2rem] border border-dashed border-border bg-card/50 backdrop-blur-sm shadow-inner">
          <div className="w-20 h-20 rounded-3xl bg-muted flex items-center justify-center mx-auto mb-6">
            <PenSquare className="h-10 w-10 text-muted-foreground" />
          </div>
          <h3 className="text-2xl font-bold mb-3 text-foreground font-display">
            {selectedType === 'all' ? "No posts shared yet" : `No ${selectedType} posts`}
          </h3>
          <p className="text-muted-foreground max-w-sm mx-auto text-base leading-relaxed mb-8">
            {selectedType === 'all' ? "Start sharing your growth journey with the 10xGrowth community." : `You haven't posted any ${selectedType} content yet.`}
          </p>
          <Link href="/community">
            <Button variant="outline" className="rounded-xl px-8 h-11 border-primary/20 hover:bg-primary/5 hover:border-primary/40 transition-all">
              Share something now
            </Button>
          </Link>
        </div>
      )}

      {/* Posts list */}
      <div className="grid gap-4">
        {sortedPosts.map((post: any) => {
          const config = getPostTypeConfig(post.postType);
          const isDeleting = deletingId === post.id;
          return (
            <div
              key={post.id}
              className={cn(
                "rounded-2xl border border-border bg-card p-5 flex gap-5 transition-all hover:shadow-lg hover:border-primary/20 group",
                isDeleting && 'opacity-40 pointer-events-none'
              )}
            >
              {/* Type icon */}
              <div className={cn(
                "flex-shrink-0 p-3.5 rounded-2xl h-fit transition-transform group-hover:scale-110",
                config.bgColor,
                config.color
              )}>
                <config.icon className="h-5 w-5" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge variant="outline" className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border-current/20", config.bgColor, config.color)}>
                        {config.label}
                      </Badge>
                      <span className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
                        <Clock className="w-3 h-3" />
                        {post.createdAt ? formatDistanceToNow(new Date(post.createdAt), { addSuffix: true }) : ''}
                      </span>
                    </div>
                    {post.title && (
                      <p className="text-lg font-bold text-foreground font-display leading-tight truncate group-hover:text-primary transition-colors">{post.title}</p>
                    )}
                    <p className="text-sm text-foreground/70 line-clamp-2 mt-1.5 leading-relaxed">{post.description}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        setEditingPost(post);
                        setIsEditDialogOpen(true);
                      }}
                      className="flex-shrink-0 p-2 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all active:scale-90"
                      aria-label="Edit post"
                    >
                      <Pencil className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => setPendingDeleteId(post.id)}
                      className="flex-shrink-0 p-2 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all active:scale-90"
                      aria-label="Delete post"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Stats + link */}
                <div className="flex items-center gap-6 mt-5 pt-4 border-t border-border/50">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground/80">
                      <ThumbsUp className="h-3.5 w-3.5" /> {post.likesCount}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground/80">
                      <MessageSquare className="h-3.5 w-3.5" /> {post.commentsCount}
                    </span>
                  </div>
                  <Link href="/community" className="flex items-center gap-1.5 text-xs font-bold text-primary hover:underline ml-auto group/link">
                    View in community <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Delete confirmation */}
      <AlertDialog open={!!pendingDeleteId} onOpenChange={(open) => { if (!open) setPendingDeleteId(null); }}>
        <AlertDialogContent className="rounded-2xl border-border shadow-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-bold font-display">Delete this post?</AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground leading-relaxed">
              This action cannot be undone. The post and all its interactions will be permanently removed from the community.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2 sm:gap-0">
            <AlertDialogCancel className="rounded-xl border-border hover:bg-muted font-semibold transition-all">Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="rounded-xl bg-destructive text-destructive-foreground hover:bg-destructive/90 font-semibold shadow-lg shadow-destructive/20 transition-all active:scale-95">
              Delete Forever
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {editingPost && (
        <EditPostDialog 
          post={editingPost}
          open={isEditDialogOpen}
          onOpenChange={setIsEditDialogOpen}
        />
      )}
    </div>
  );
}
