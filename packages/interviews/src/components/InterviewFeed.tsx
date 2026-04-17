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

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <header className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
          Changemakers
        </h1>
        <p className="text-muted-foreground">
          Living interviews from people building things that matter.
        </p>
      </header>

      <div className="grid sm:grid-cols-2 gap-3 mb-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by location…"
            className="pl-9"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
        <Input
          placeholder="Focus area (e.g., Environment)"
          value={focusArea}
          onChange={(e) => setFocusArea(e.target.value)}
        />
      </div>

      {isLoading ? (
        <div className="text-center py-16 text-muted-foreground">Loading…</div>
      ) : interviews.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          No changemakers match those filters yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {interviews.map((i) => (
            <InterviewCard key={i.id} interview={i} />
          ))}
        </div>
      )}
    </div>
  );
}
