'use client';

import React, { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@platform/ui/components/avatar';
import { Badge } from '@platform/ui/components/badge';
import { Button } from '@platform/ui/components/button';
import { ArrowLeft, ThumbsUp, MessageSquare, Users, ExternalLink } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useAuth } from '@platform/auth';
import { useToast } from '@platform/ui';
import { useQueryClient } from '@tanstack/react-query';
import { toggleLikeAction } from '../actions/like-actions';
import { usePostDetail } from '../hooks/use-post-detail';
import { getPostTypeConfig, getResponseConfig } from '../lib/post-types';
import { PostMetadataDisplay } from './PostMetadataDisplay';
import { CommentSection } from './CommentSection';
import { BookmarkButton } from './BookmarkButton';
import { ShareButton } from './ShareButton';
import { ResponseFormDialog } from './ResponseFormDialog';
import { ResponsesList } from './ResponsesList';
import { JourneyTimeline } from './JourneyTimeline';
import { useAppConfig } from '@platform/config';
import type { PostType } from '@platform/db';

interface PostDetailProps {
  postId: string;
  onBack?: () => void;
}

export function PostDetail({ postId, onBack }: PostDetailProps) {
  const { data: post, isLoading } = usePostDetail(postId);
  const { user } = useAuth();
  const appConfig = useAppConfig();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [responseDialogOpen, setResponseDialogOpen] = useState(false);
  const [showComments, setShowComments] = useState(true);
  const [optimisticLikes, setOptimisticLikes] = useState<number | null>(null);
  const [isLiked, setIsLiked] = useState<boolean | null>(null);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground">Post not found.</p>
        {onBack && (
          <Button variant="ghost" onClick={onBack} className="mt-2">
            Go back
          </Button>
        )}
      </div>
    );
  }

  const typeConfig = getPostTypeConfig(post.postType);
  const responseConfig = post.responsesEnabled ? getResponseConfig(post.postType) : null;
  const isCreator = user?.id === post.userId;
  const liked = isLiked ?? (user ? post.likes?.some((l: any) => l.user_id === user.id) : false);
  const likesCount = optimisticLikes ?? post.likesCount;

  const handleLike = async () => {
    if (!user) return;
    const newLiked = !liked;
    setIsLiked(newLiked);
    setOptimisticLikes(newLiked ? likesCount + 1 : likesCount - 1);

    const result = await toggleLikeAction(post.id, user.id);
    if (!result.success) {
      setIsLiked(!newLiked);
      setOptimisticLikes(likesCount);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Back button */}
      {onBack && (
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to feed
        </button>
      )}

      {/* Main card */}
      <div className="rounded-2xl border border-border bg-card text-card-foreground shadow-sm overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between p-5 pb-3">
          <div className="flex items-center gap-3">
            <Avatar className="h-11 w-11">
              <AvatarImage src={post.user.avatarUrl ?? ''} />
              <AvatarFallback className="bg-primary/10 text-primary text-sm">
                {post.user.fullName.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold text-foreground">{post.user.fullName}</p>
              <p className="text-xs text-muted-foreground">
                {post.createdAt
                  ? formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })
                  : 'Just now'}
              </p>
            </div>
          </div>
          <Badge
            variant="outline"
            className={`text-[10px] capitalize ${typeConfig.bgColor} ${typeConfig.color} border-current/20`}
          >
            {typeConfig.label}
          </Badge>
        </div>

        {/* Content */}
        <div className="px-5 pb-4 space-y-3">
          {post.title && (
            <h1 className="text-xl font-bold text-foreground leading-tight">{post.title}</h1>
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

          {/* Image */}
          {post.imageUrl && (
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border">
              <img
                src={post.imageUrl}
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

          {/* Response CTA */}
          {responseConfig && !isCreator && (
            <div className="flex items-center gap-3 pt-2">
              <Button onClick={() => setResponseDialogOpen(true)}>
                {responseConfig.ctaLabel}
              </Button>
              {post.responsesCount > 0 && (
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" />
                  {post.responsesCount} {responseConfig.responsesLabel.toLowerCase()}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Footer / actions */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-border">
          <div className="flex items-center gap-1">
            <button
              onClick={handleLike}
              disabled={!user}
              className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                liked
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              } disabled:opacity-40`}
            >
              <ThumbsUp className={`h-3.5 w-3.5 ${liked ? 'fill-current' : ''}`} />
              {likesCount}
            </button>

            <button
              onClick={() => setShowComments(!showComments)}
              className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                showComments
                  ? 'bg-muted text-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <MessageSquare className="h-3.5 w-3.5" />
              {post.comments?.length ?? 0}
            </button>

            {post.responsesEnabled && post.responsesCount > 0 && (
              <span className="flex items-center gap-1.5 px-2 py-1.5 text-xs font-medium text-muted-foreground">
                <Users className="h-3.5 w-3.5" />
                {post.responsesCount}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1">
            <ShareButton postId={post.id} title={post.title} description={post.description} />
            <BookmarkButton postId={post.id} initialBookmarked={post.isBookmarked} />
          </div>
        </div>

        {/* Comments */}
        {showComments && (
          <div className="px-5 pb-5">
            <CommentSection postId={post.id} comments={post.comments} />
          </div>
        )}
      </div>

      {/* Responses list — visible to creator and admin */}
      {isCreator && responseConfig && (
        <div className="rounded-2xl border border-border bg-card p-5">
          <ResponsesList
            postId={post.id}
            responsesLabel={responseConfig.responsesLabel}
          />
        </div>
      )}

      {/* Journey timeline — visible when post is a journey (not for SaSarjan) */}
      {post.isJourney && appConfig.slug !== 'sasarjan' && (
        <div className="rounded-2xl border border-border bg-card p-5">
          <JourneyTimeline postId={post.id} isOwner={isCreator} />
        </div>
      )}

      {/* Response form dialog */}
      <ResponseFormDialog
        postId={post.id}
        postType={post.postType as PostType}
        postTitle={post.title}
        open={responseDialogOpen}
        onOpenChange={setResponseDialogOpen}
        onSuccess={() => {
          queryClient.invalidateQueries({ queryKey: ['post-detail', postId] });
          queryClient.invalidateQueries({ queryKey: ['post-responses', postId] });
        }}
      />
    </div>
  );
}
