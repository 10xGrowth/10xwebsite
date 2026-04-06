'use client';

import { useState } from 'react';
import { useQueryClient } from '@platform/ui';
import { useMyPosts } from '@platform/community';
import { getPostTypeConfig, POST_TYPE_CONFIGS } from '@platform/community';
import { useToast } from '@platform/ui';
import { deletePostAction } from '@platform/community/server';
import { formatDistanceToNow } from 'date-fns';
import { Trash2, ThumbsUp, MessageSquare, PenSquare, ExternalLink, Route, Users } from 'lucide-react';
import { convertToJourneyAction } from '@platform/community/server';
import { Button } from '@platform/ui/components/button';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@platform/ui/components/select";
import { Badge } from '@platform/ui/components/badge';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@platform/ui/components/alert-dialog';
import type { PostType } from '@platform/db';
import Link from 'next/link';

const ALL_TYPES = [{ value: 'all', label: 'All' }, ...POST_TYPE_CONFIGS.map(c => ({ value: c.value, label: c.label }))];

export function MyPostsContent() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedType, setSelectedType] = useState<PostType | 'all'>('all');
  const [sortBy, setSortBy] = useState<'latest' | 'oldest'>('latest');
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [convertingId, setConvertingId] = useState<string | null>(null);

  const handleConvertToJourney = async (postId: string, userId: string) => {
    setConvertingId(postId);
    const result = await convertToJourneyAction(postId, userId);
    if (result.success) {
      toast({ title: 'Journey started!', description: 'Track progress from My Journeys.' });
      queryClient.invalidateQueries({ queryKey: ['my-posts'] });
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.error });
    }
    setConvertingId(null);
  };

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

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Posts</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {posts?.length ?? 0} post{(posts?.length ?? 0) !== 1 ? 's' : ''} published
          </p>
        </div>
        <div className="flex items-center gap-3 self-start md:self-auto flex-wrap sm:flex-nowrap">
          <Link href="/community">
            <Button size="sm" className="gap-2">
              <PenSquare className="h-4 w-4" />
              New Post
            </Button>
          </Link>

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

      {/* Type filter */}
      <div className="flex flex-wrap gap-2">
        {ALL_TYPES.map((t) => (
          <button
            key={t.value}
            onClick={() => setSelectedType(t.value as PostType | 'all')}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${
              selectedType === t.value
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-muted text-muted-foreground border-border hover:bg-muted/80'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary" />
        </div>
      )}

      {/* Empty state */}
      {!isLoading && (!posts || posts.length === 0) && (
        <div className="text-center py-16 rounded-2xl border border-dashed border-border">
          <p className="text-muted-foreground text-sm mb-4">
            {selectedType === 'all' ? "You haven't shared anything yet." : `No ${selectedType} posts yet.`}
          </p>
          <Link href="/community">
            <Button variant="outline" size="sm">Share something with the community</Button>
          </Link>
        </div>
      )}

      {/* Posts list */}
      <div className="space-y-3">
        {[...(posts ?? [])].sort((a, b) => {
          const dateA = new Date(a.createdAt || 0).getTime();
          const dateB = new Date(b.createdAt || 0).getTime();
          return sortBy === 'latest' ? dateB - dateA : dateA - dateB;
        }).map((post: any) => {
          const config = getPostTypeConfig(post.postType);
          const isDeleting = deletingId === post.id;
          return (
            <div
              key={post.id}
              className={`rounded-2xl border border-border bg-card p-4 flex gap-4 transition-opacity ${isDeleting ? 'opacity-40 pointer-events-none' : ''}`}
            >
              {/* Type icon */}
              <div className={`flex-shrink-0 p-2.5 rounded-xl h-fit ${config.bgColor} ${config.color}`}>
                <config.icon className="h-4 w-4" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="outline" className={`text-[10px] capitalize ${config.bgColor} ${config.color} border-current/20`}>
                        {config.label}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {post.createdAt ? formatDistanceToNow(new Date(post.createdAt), { addSuffix: true }) : ''}
                      </span>
                    </div>
                    {post.title && (
                      <p className="text-sm font-semibold text-foreground mt-1 truncate">{post.title}</p>
                    )}
                    <p className="text-sm text-muted-foreground line-clamp-2 mt-0.5">{post.description}</p>
                  </div>

                  {/* Actions */}
                  <button
                    onClick={() => setPendingDeleteId(post.id)}
                    className="flex-shrink-0 p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                    aria-label="Delete post"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                {/* Stats + link */}
                <div className="flex items-center gap-4 mt-2">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <ThumbsUp className="h-3 w-3" /> {post.likesCount}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MessageSquare className="h-3 w-3" /> {post.commentsCount}
                  </span>
                  {(post.responsesCount ?? 0) > 0 && (
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Users className="h-3 w-3" /> {post.responsesCount}
                    </span>
                  )}
                  {/* Journey functionality removed for SaSarjan as per user request */}
                  {/* {!post.isJourney && (
                    <button
                      onClick={() => handleConvertToJourney(post.id, post.userId)}
                      disabled={convertingId === post.id}
                      className="flex items-center gap-1 text-xs text-primary hover:underline disabled:opacity-40"
                    >
                      <Route className="h-3 w-3" /> {convertingId === post.id ? 'Starting...' : 'Start Journey'}
                    </button>
                  )}
                  {post.isJourney && (
                    <Link href="/dashboard/my-journeys" className="flex items-center gap-1 text-xs text-green-600 hover:underline">
                      <Route className="h-3 w-3" /> Journey
                    </Link>
                  )} */}
                  <Link href={`/community/${post.id}`} className="flex items-center gap-1 text-xs text-primary hover:underline ml-auto">
                    <ExternalLink className="h-3 w-3" /> View details
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Delete confirmation */}
      <AlertDialog open={!!pendingDeleteId} onOpenChange={(open) => { if (!open) setPendingDeleteId(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this post?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The post and all its likes and comments will be permanently removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
