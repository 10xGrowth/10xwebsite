'use client';

import Link from 'next/link';
import { MapPin, Sparkles } from 'lucide-react';
import type { FeedInterview } from '../hooks/use-interviews-feed';

interface InterviewCardProps {
  interview: FeedInterview;
}

export function InterviewCard({ interview }: InterviewCardProps) {
  return (
    <Link
      href={`/changemakers/${interview.handle}`}
      className="block bg-card rounded-2xl border border-border p-5 hover:border-primary/30 hover:shadow-md transition-all duration-200 group"
    >
      <div className="flex items-start gap-4">
        {interview.photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={interview.photoUrl}
            alt={interview.displayName}
            className="h-14 w-14 rounded-xl object-cover border border-border"
          />
        ) : (
          <div className="h-14 w-14 rounded-xl bg-muted" />
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <h3 className="text-base font-semibold text-foreground truncate group-hover:text-primary">
              {interview.displayName}
            </h3>
            {interview.isFeatured && (
              <Sparkles className="h-3.5 w-3.5 text-amber-500 shrink-0" />
            )}
          </div>
          {interview.tagline && (
            <p className="text-sm text-muted-foreground line-clamp-2">{interview.tagline}</p>
          )}
          {interview.locationText && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
              <MapPin className="h-3 w-3" />
              {interview.locationText}
            </div>
          )}
        </div>
      </div>
      {interview.focusAreas.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-4">
          {interview.focusAreas.slice(0, 4).map((area) => (
            <span
              key={area}
              className="inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary"
            >
              {area}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}
