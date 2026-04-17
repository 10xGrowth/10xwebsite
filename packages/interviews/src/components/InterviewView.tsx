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
    return <div className="px-4 py-24 text-center text-muted-foreground">Loading interview...</div>;
  }
  if (!interview) {
    return (
      <div className="px-4 py-24 text-center text-muted-foreground">
        This interview doesn't exist or isn't public yet.
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[24rem] bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.12),transparent_34%),radial-gradient(circle_at_top_right,rgba(249,115,22,0.12),transparent_28%)]" />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
        <InterviewHeader interview={interview} />

        <div className="mt-10 grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)] xl:gap-10">
          <TimelineNav sections={interview.sections} />
          <div className="min-w-0 space-y-8">
            {interview.sections.map((section) => (
              <SectionPanel key={section.id} section={section} interview={interview} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
