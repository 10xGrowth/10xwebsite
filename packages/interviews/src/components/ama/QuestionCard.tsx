'use client';

import { useState, useTransition } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { Button } from '@platform/ui/components/button';
import { Textarea } from '@platform/ui/components/textarea';
import { useAuth } from '@platform/auth';
import type { AmaQuestion } from '../../hooks/use-ama';
import { answerQuestionAction, hideQuestionAction } from '../../actions/ama-actions';
import { UpvoteButton } from './UpvoteButton';

interface QuestionCardProps {
  question: AmaQuestion;
  ownerId: string;
}

export function QuestionCard({ question, ownerId }: QuestionCardProps) {
  const { user } = useAuth();
  const isOwner = user?.id === ownerId;
  const [replying, setReplying] = useState(false);
  const [answerBody, setAnswerBody] = useState(question.answer?.body ?? '');
  const [pending, startTransition] = useTransition();

  return (
    <article className="bg-card rounded-2xl border border-border p-4">
      <header className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-2 min-w-0">
          {question.askerAvatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={question.askerAvatar} alt="" className="h-7 w-7 rounded-full" />
          ) : (
            <div className="h-7 w-7 rounded-full bg-muted" />
          )}
          <div className="min-w-0">
            <div className="text-sm font-medium text-foreground truncate">
              {question.askerName ?? 'Anonymous'}
            </div>
            <div className="text-xs text-muted-foreground">
              {formatDistanceToNow(new Date(question.createdAt), { addSuffix: true })}
            </div>
          </div>
        </div>
        <UpvoteButton
          questionId={question.id}
          upvoteCount={question.upvoteCount}
          hasUpvoted={question.hasUpvoted}
          userId={user?.id ?? null}
        />
      </header>

      <p className="text-sm text-foreground whitespace-pre-wrap mb-3">{question.question}</p>

      {question.answer?.body && (
        <div className="bg-muted/50 rounded-xl p-3 mb-3">
          <div className="text-xs font-medium text-primary mb-1">Answer</div>
          <p className="text-sm text-foreground whitespace-pre-wrap">{question.answer.body}</p>
        </div>
      )}

      {isOwner && !replying && (
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => setReplying(true)}>
            {question.answer ? 'Edit answer' : 'Answer'}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            disabled={pending}
            onClick={() =>
              startTransition(async () => {
                await hideQuestionAction(question.id);
              })
            }
          >
            Hide
          </Button>
        </div>
      )}

      {isOwner && replying && (
        <div className="space-y-2">
          <Textarea
            value={answerBody}
            onChange={(e) => setAnswerBody(e.target.value)}
            rows={3}
            placeholder="Your answer…"
          />
          <div className="flex gap-2 justify-end">
            <Button size="sm" variant="ghost" onClick={() => setReplying(false)}>
              Cancel
            </Button>
            <Button
              size="sm"
              disabled={pending || !answerBody.trim()}
              onClick={() =>
                startTransition(async () => {
                  await answerQuestionAction({
                    questionId: question.id,
                    interviewId: question.interviewId,
                    kind: 'text',
                    body: answerBody.trim(),
                    mediaUrl: null,
                  });
                  setReplying(false);
                })
              }
            >
              {pending ? 'Saving…' : 'Save answer'}
            </Button>
          </div>
        </div>
      )}
    </article>
  );
}
