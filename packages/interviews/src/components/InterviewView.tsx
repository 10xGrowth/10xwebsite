'use client';

import { useInterviewByHandle } from '../hooks/use-interview';
import { InterviewHeader } from './InterviewHeader';
import { TimelineNav } from './TimelineNav';
import { SectionPanel } from './SectionPanel';

interface InterviewViewProps {
  handle: string;
}

export function InterviewView({ handle }: InterviewViewProps) {
  const { data: interview, isLoading } = useInterviewByHandle(handle);

  if (isLoading) {
    return <div className="text-center py-24 text-muted-foreground">Loading interview…</div>;
  }
  if (!interview) {
    return (
      <div className="text-center py-24 text-muted-foreground">
        This interview doesn't exist or isn't public yet.
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <InterviewHeader interview={interview} />

      <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-10 mt-12">
        <TimelineNav sections={interview.sections} />
        <div className="space-y-16 min-w-0">
          {interview.sections.map((s) => (
            <SectionPanel key={s.id} section={s} interview={interview} />
          ))}
        </div>
      </div>
    </div>
  );
}
