'use client';

import { useTransition } from 'react';
import { ArrowUp } from 'lucide-react';
import { cn } from '@platform/ui';
import { toggleUpvoteAction } from '../../actions/ama-actions';

interface UpvoteButtonProps {
  questionId: string;
  upvoteCount: number;
  hasUpvoted: boolean;
  userId: string | null;
}

export function UpvoteButton({ questionId, upvoteCount, hasUpvoted, userId }: UpvoteButtonProps) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={!userId || pending}
      onClick={() =>
        startTransition(async () => {
          if (!userId) return;
          await toggleUpvoteAction(questionId, userId);
        })
      }
      className={cn(
        'inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full border transition-colors',
        hasUpvoted
          ? 'bg-primary/10 border-primary/30 text-primary'
          : 'border-border text-muted-foreground hover:text-foreground',
        !userId && 'opacity-50 cursor-not-allowed',
      )}
      title={userId ? 'Upvote' : 'Log in to upvote'}
    >
      <ArrowUp className="h-3.5 w-3.5" />
      {upvoteCount}
    </button>
  );
}
