'use client';

import { useAmaQuestions } from '../../hooks/use-ama';
import { AskQuestionForm } from './AskQuestionForm';
import { QuestionCard } from './QuestionCard';

interface AMAPanelProps {
  interviewId: string;
  ownerId: string;
}

export function AMAPanel({ interviewId, ownerId }: AMAPanelProps) {
  const { data: questions = [], isLoading } = useAmaQuestions(interviewId);

  return (
    <div className="space-y-6">
      <AskQuestionForm interviewId={interviewId} />

      {isLoading ? (
        <div className="text-sm text-muted-foreground">Loading questions…</div>
      ) : questions.length === 0 ? (
        <div className="text-sm text-muted-foreground italic">
          No questions yet — be the first to ask.
        </div>
      ) : (
        <div className="space-y-3">
          {questions.map((q) => (
            <QuestionCard key={q.id} question={q} ownerId={ownerId} />
          ))}
        </div>
      )}
    </div>
  );
}
