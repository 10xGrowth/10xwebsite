'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@platform/ui/components/input';
import { useInterviewsFeed } from '../hooks/use-interviews-feed';
import { InterviewCard } from './InterviewCard';

export function InterviewFeed() {
  const [location, setLocation] = useState('');
  const [focusArea, setFocusArea] = useState('');
  const { data: interviews = [], isLoading } = useInterviewsFeed({ location, focusArea });
  const visibleCount = isLoading ? null : interviews.length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
      <header className="relative overflow-hidden rounded-[32px] border border-border/70 bg-gradient-to-br from-white via-background to-primary/[0.06] p-6 shadow-[0_24px_80px_-48px_rgba(15,23,42,0.3)] sm:p-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.12),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(249,115,22,0.12),transparent_28%)]" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center rounded-full border border-primary/15 bg-white/80 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-primary/80 backdrop-blur">
              SevaPremi network
            </div>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Changemakers
            </h1>
            <p className="mt-3 text-base leading-8 text-foreground/70 sm:text-lg">
              Living interviews from people building things that matter. Explore their
              journeys, current asks, and the support they can offer back.
            </p>
          </div>

          <div className="rounded-2xl border border-white/70 bg-white/75 px-5 py-4 shadow-sm backdrop-blur">
            <div className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
              Currently visible
            </div>
            <div className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
              {visibleCount ?? '--'}
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              public interviews matching your filters
            </p>
          </div>
        </div>
      </header>

      <div className="mt-6 rounded-[28px] border border-border/70 bg-card/80 p-4 shadow-sm backdrop-blur-sm sm:p-5">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Filter by location"
              className="h-11 rounded-xl border-border/70 bg-background pl-9"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
          <Input
            placeholder="Filter by focus area (e.g. Environment)"
            className="h-11 rounded-xl border-border/70 bg-background"
            value={focusArea}
            onChange={(e) => setFocusArea(e.target.value)}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="py-16 text-center text-muted-foreground">Loading...</div>
      ) : interviews.length === 0 ? (
        <div className="mt-8 rounded-[28px] border border-dashed border-border/80 bg-card/70 px-6 py-14 text-center text-muted-foreground">
          No changemakers match those filters yet.
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {interviews.map((interview) => (
            <InterviewCard key={interview.id} interview={interview} />
          ))}
        </div>
      )}
    </div>
  );
}
