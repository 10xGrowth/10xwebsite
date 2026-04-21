'use client';

import React, { useState, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@platform/ui/components/avatar';
import { Badge } from '@platform/ui/components/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@platform/ui/components/dropdown-menu';
import { ThumbsUp, MessageSquare, ExternalLink, MoreVertical, Trash2, Edit, Users, Loader2, Send } from 'lucide-react';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@platform/ui/components/carousel";
import { formatDistanceToNow } from 'date-fns';
import { toggleLikeAction } from '../actions/like-actions';
import { deletePostAction, updatePostAction } from '../actions/post-actions';
import { useAuth } from '@platform/auth';
import { useToast, useQueryClient, TimeAgo, cn } from '@platform/ui';
import { Button } from '@platform/ui/components/button';
import { CommentSection } from './CommentSection';
import { EditPostDialog } from './EditPostDialog';
import { BookmarkButton } from './BookmarkButton';
import { ShareButton } from './ShareButton';
import { PostMetadataDisplay } from './PostMetadataDisplay';
import { getPostTypeConfig, getResponseConfig } from '../lib/post-types';
import type { PostType } from '@platform/db';

export interface PostCardPost {
  id: string;
  userId: string;
  title: string | null;
  description: string;
  imageUrl: string | null;
  linkUrl: string | null;
  postType: string;
  createdAt: Date | string | null;
  likesCount: number;
  visibility?: string;
  metadata?: Record<string, unknown>;
  user: {
    fullName: string;
    avatarUrl: string | null;
  };
  comments: {
    id: string;
    commentText: string;
    createdAt: Date | string | null;
    user: { fullName: string; avatarUrl: string | null };
  }[];
  likes: { user_id?: string; id?: string }[];
  isBookmarked?: boolean;
  responsesEnabled?: boolean;
  responsesCount?: number;
  imageUrls?: string[];
}

interface PostCardProps {
  post: PostCardPost;
}

export function PostCard({ post }: PostCardProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showComments, setShowComments] = useState(false);
  const [optimisticLikes, setOptimisticLikes] = useState(post.likesCount);
  const [isLiked, setIsLiked] = useState(
    user ? post.likes?.some((l: any) => l.user_id === user.id) : false
  );
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  // Sync state with props when data changes (e.g. from react-query cache update)
  useEffect(() => {
    setIsLiked(user ? post.likes?.some((l: any) => l.user_id === user.id) : false);
    setOptimisticLikes(post.likesCount);
  }, [post.likes, post.likesCount, user]);

  const typeConfig = getPostTypeConfig(post.postType);

  const handlePublishDraft = async () => {
    setIsPublishing(true);
    try {
      const result = await updatePostAction(post.id, { visibility: 'public' });
      if (result.success) {
        toast({ title: 'Published!', description: 'Your post is now live in the community.' });
        queryClient.invalidateQueries({ queryKey: ['my-posts'] });
        queryClient.invalidateQueries({ queryKey: ['posts'] });
      } else {
        toast({ variant: 'destructive', title: 'Error', description: result.error || 'Failed to publish.' });
      }
    } finally {
      setIsPublishing(false);
    }
  };

  const handleLike = async () => {
    if (!user) return;
    const newLiked = !isLiked;
    setIsLiked(newLiked);
    setOptimisticLikes((prev: number) => (newLiked ? prev + 1 : prev - 1));

    const result = await toggleLikeAction(post.id, user.id, {
      fullName: user.user_metadata?.full_name || 'Anonymous',
      email: user.email || ''
    });
    if (!result.success) {
      setIsLiked(!newLiked);
      setOptimisticLikes((prev: number) => (!newLiked ? prev + 1 : prev - 1));
    } else {
      queryClient.invalidateQueries({ queryKey: ['my-liked-posts', user?.id] });
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    }
  };

  return (
    <div className="rounded-2xl border border-border bg-card text-card-foreground shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
      {/* Header */}
      <div className="flex items-start justify-between p-4 pb-3">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={post.user.avatarUrl ?? ''} />
            <AvatarFallback className="bg-primary/10 text-primary text-sm">
              {post.user.fullName.split(' ').map((n) => n[0]).join('').slice(0, 2)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-semibold text-foreground">{post.user.fullName}</p>
            <p className="text-xs text-muted-foreground">
              <TimeAgo date={post.createdAt} />
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge
            variant="outline"
            className={`text-[10px] capitalize ${typeConfig.bgColor} ${typeConfig.color} border-current/20`}
          >
            {typeConfig.label}
          </Badge>
          {user?.id === post.userId && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="p-1 rounded-full hover:bg-muted text-muted-foreground transition-colors">
                  <MoreVertical className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  className="cursor-pointer"
                  onClick={() => setIsEditDialogOpen(true)}
                >
                  <Edit className="mr-2 h-4 w-4" />
                  Edit Post
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="text-destructive focus:bg-destructive/10 cursor-pointer"
                  onClick={async () => {
                    if (confirm('Are you sure you want to delete this post?')) {
                      const result = await deletePostAction(post.id);
                      if (result.success) {
                        toast({
                          title: 'Post deleted',
                          description: 'Your post has been successfully removed.',
                        });
                      } else {
                        toast({
                          title: 'Error',
                          description: result.error || 'Failed to delete post. Please try again.',
                          variant: 'destructive',
                        });
                      }
                    }
                  }}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Post
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pb-3 space-y-2">
        {post.title && (
          <Link href={`/community/${post.id}`} className="hover:underline">
            <h3 className="text-base font-bold text-foreground leading-tight">{post.title}</h3>
          </Link>
        )}
        <p className="text-sm text-foreground/80 whitespace-pre-wrap leading-relaxed">
          {post.description}
        </p>

        {/* Type-specific metadata */}
        {post.metadata && Object.keys(post.metadata).length > 0 && (
          <PostMetadataDisplay
            postType={post.postType as PostType}
            metadata={post.metadata as Record<string, unknown>}
          />
        )}

        {/* Images */}
        {post.imageUrls && post.imageUrls.length > 1 ? (
          <div className="relative w-full mt-2 px-10">
            <Carousel className="w-full">
              <CarouselContent>
                {post.imageUrls.map((url, index) => (
                  <CarouselItem key={index}>
                    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border">
                      <img
                        src={url}
                        alt={`${post.title ?? 'Post image'} - ${index + 1}`}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-2 bg-background/80 shadow-md backdrop-blur-md border-border/50 text-foreground hover:bg-background" />
              <CarouselNext className="right-2 bg-background/80 shadow-md backdrop-blur-md border-border/50 text-foreground hover:bg-background" />
            </Carousel>
          </div>
        ) : (post.imageUrl || (post.imageUrls && post.imageUrls.length === 1)) && (
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border mt-2">
            <img
              src={post.imageUrls?.[0] || post.imageUrl || ''}
              alt={post.title ?? 'Post image'}
              className="object-cover w-full h-full"
            />
          </div>
        )}

        {/* External link */}
        {post.linkUrl && (
          <a
            href={post.linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 border border-border hover:bg-muted transition-colors group"
          >
            <div className={`p-2 rounded-lg ${typeConfig.bgColor} ${typeConfig.color}`}>
              <ExternalLink className="h-4 w-4" />
            </div>
            <div className="flex flex-col overflow-hidden min-w-0">
              <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                Related Link
              </span>
              <span className="text-xs text-foreground truncate">{post.linkUrl}</span>
            </div>
          </a>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-4 py-2 border-t border-border">
        {post.visibility === 'draft' ? (
          <div className="flex items-center justify-end w-full gap-3 py-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditDialogOpen(true)}
              className="h-8 px-3 text-xs font-semibold rounded-xl bg-card border-border hover:bg-muted transition-colors"
            >
              <Edit className="h-3.5 w-3.5 mr-1.5" /> Continue Editing
            </Button>
            <Button
              size="sm"
              onClick={handlePublishDraft}
              disabled={isPublishing}
              className="h-8 px-4 text-xs font-bold rounded-xl shadow-sm transition-all active:scale-95"
            >
              {isPublishing ? <Loader2 className="h-3.5 w-3.5 animate-spin mr-1.5" /> : <Send className="h-3.5 w-3.5 mr-1.5" />}
              Publish Now
            </Button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-1">
              <button
                onClick={handleLike}
                disabled={!user}
                className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium transition-colors ${isLiked
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  } disabled:opacity-40`}
              >
                <ThumbsUp className={`h-3.5 w-3.5 ${isLiked ? 'fill-current' : ''}`} />
                {optimisticLikes}
              </button>

              <button
                onClick={() => setShowComments(!showComments)}
                className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium transition-colors ${showComments
                    ? 'bg-muted text-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
              >
                <MessageSquare className="h-3.5 w-3.5" />
                {post.comments?.length ?? 0}
              </button>

              {post.responsesEnabled && (
                <Link
                  href={`/community/${post.id}`}
                  className={cn(
                    "flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium transition-colors",
                    (post.responsesCount ?? 0) > 0 
                      ? "bg-orange-500/10 text-orange-600 hover:bg-orange-500/20" 
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                  title={getResponseConfig(post.postType)?.responsesLabel ?? "Responses"}
                >
                  <Users className="h-3.5 w-3.5" />
                  {post.responsesCount ?? 0}
                </Link>
              )}
            </div>

            <div className="flex items-center gap-1">
              <ShareButton postId={post.id} title={post.title} description={post.description} />
              <BookmarkButton postId={post.id} initialBookmarked={post.isBookmarked} />
            </div>
          </>
        )}
      </div>

      {/* Comments */}
      {showComments && (
        <div className="px-4 pb-4">
          <CommentSection postId={post.id} comments={post.comments} />
        </div>
      )}

      {/* Edit Dialog */}
      <EditPostDialog
        post={post}
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
      />
    </div>
  );
}
