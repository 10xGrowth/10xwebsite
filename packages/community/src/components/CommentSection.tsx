'use client';

import React, { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@platform/ui/components/avatar';
import { formatDistanceToNow } from 'date-fns';
import { addCommentAction } from '../actions/comment-actions';
import { useAuth } from '@platform/auth';

interface Comment {
  id: string;
  commentText: string;
  createdAt: Date | string | null;
  user: {
    fullName: string;
    avatarUrl: string | null;
  };
}

interface CommentSectionProps {
  postId: string;
  comments: Comment[];
}

export function CommentSection({ postId, comments }: CommentSectionProps) {
  const { user } = useAuth();
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !user) return;

    setIsSubmitting(true);
    try {
      const result = await addCommentAction({
        postId,
        userId: user.id,
        commentText: newComment,
      });
      if (result.success) setNewComment('');
      else console.error('Failed to add comment:', result.error);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4 mt-4 pt-4 border-t border-border">
      {user && (
        <form onSubmit={handleSubmit} className="flex gap-3">
          <Avatar className="h-8 w-8 mt-1">
            <AvatarFallback className="bg-primary/20 text-primary text-xs">U</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-2">
            <textarea
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              rows={2}
              className="w-full text-sm border border-border rounded-xl px-3 py-2 bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={!newComment.trim() || isSubmitting}
                className="px-3 py-1.5 text-xs font-medium bg-primary text-primary-foreground rounded-lg disabled:opacity-50 hover:opacity-90 transition-opacity"
              >
                {isSubmitting ? 'Posting...' : 'Post Comment'}
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {comments.length > 0 ? (
          comments.map((comment) => (
            <div key={comment.id} className="flex gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={comment.user.avatarUrl ?? ''} />
                <AvatarFallback className="bg-primary/10 text-primary text-[10px]">
                  {comment.user.fullName.split(' ').map((n) => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 rounded-2xl bg-muted/50 border border-border p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-foreground">{comment.user.fullName}</span>
                  <span className="text-[10px] text-muted-foreground">
                    {comment.createdAt
                      ? formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })
                      : 'Just now'}
                  </span>
                </div>
                <p className="text-xs text-foreground/80 leading-relaxed">{comment.commentText}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-xs text-muted-foreground py-3">No comments yet. Be the first!</p>
        )}
      </div>
    </div>
  );
}
