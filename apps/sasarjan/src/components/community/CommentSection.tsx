'use client';

import React, { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@platform/ui/components/avatar';
import { Button } from '@platform/ui/components/button';
import { Textarea } from '@platform/ui/components/textarea';
import { formatDistanceToNow } from 'date-fns';
import { addCommentAction } from '@/app/community/actions';
import { useAuth } from '@platform/auth';

interface Comment {
  id: string;
  commentText: string;
  createdAt: Date | null;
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

      if (result.success) {
        setNewComment('');
      } else {
        alert('Failed to add comment: ' + result.error);
      }
    } catch (err) {
      console.error(err);
      alert('An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 mt-4 pt-4 border-t border-white/5">
      <form onSubmit={handleSubmit} className="flex gap-3">
        <Avatar className="h-8 w-8 border border-white/10 mt-1">
          <AvatarFallback className="bg-pink-600 text-xs">U</AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-2">
          <Textarea 
            placeholder="Write a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="min-h-[80px] bg-white/5 border-white/10 text-sm py-2 px-3 text-white placeholder:text-white/30"
          />
          <div className="flex justify-end">
            <Button size="sm" type="submit" disabled={!newComment.trim()} className="bg-purple-600 hover:bg-purple-500 h-8 text-xs">
              Post Comment
            </Button>
          </div>
        </div>
      </form>

      <div className="space-y-4">
        {comments.length > 0 ? (
          comments.map((comment) => (
            <div key={comment.id} className="flex gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
              <Avatar className="h-8 w-8 border border-white/10">
                <AvatarImage src={comment.user.avatarUrl || ''} />
                <AvatarFallback className="bg-purple-600 text-[10px]">
                  {comment.user.fullName.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 rounded-2xl bg-white/5 border border-white/10 p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-white">{comment.user.fullName}</span>
                  <span className="text-[10px] text-white/40">
                    {comment.createdAt ? formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true }) : 'Just now'}
                  </span>
                </div>
                <p className="text-xs text-white/80 leading-relaxed">
                  {comment.commentText}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-xs text-white/30 py-4">No comments yet. Be the first to join the conversation!</p>
        )}
      </div>
    </div>
  );
}
