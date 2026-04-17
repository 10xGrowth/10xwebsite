'use client';

import { useState, useTransition } from 'react';
import { Textarea } from '@platform/ui/components/textarea';
import { Button } from '@platform/ui/components/button';
import { useAuth } from '@platform/auth';
import { askQuestionAction } from '../../actions/ama-actions';

interface AskQuestionFormProps {
  interviewId: string;
}

export function AskQuestionForm({ interviewId }: AskQuestionFormProps) {
  const { user } = useAuth();
  const [question, setQuestion] = useState('');
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  if (!user) {
    return (
      <div className="text-sm text-muted-foreground bg-muted/50 rounded-xl p-4">
        <a href="/login" className="text-primary underline">Log in</a> to ask a question.
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!question.trim()) return;
        setError(null);
        startTransition(async () => {
          const res = await askQuestionAction({
            interviewId,
            askerId: user.id,
            question: question.trim(),
          });
          if (res.success) {
            setQuestion('');
          } else {
            setError(res.error ?? 'Failed to post question');
          }
        });
      }}
      className="space-y-3"
    >
      <Textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask anything…"
        rows={3}
        maxLength={500}
      />
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{question.length}/500</span>
        <Button type="submit" disabled={pending || !question.trim()} size="sm">
          {pending ? 'Posting…' : 'Ask'}
        </Button>
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </form>
  );
}
