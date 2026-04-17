'use client';

import Link from 'next/link';
import { ArrowRight, CalendarDays, MapPin, Sparkles } from 'lucide-react';
import type { FeedInterview } from '../hooks/use-interviews-feed';

interface InterviewCardProps {
  interview: FeedInterview;
}

function formatPublishedAt(value: string | null) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0]?.toUpperCase())
    .filter(Boolean)
    .slice(0, 2)
    .join('');
}

export function InterviewCard({ interview }: InterviewCardProps) {
  const publishedAt = formatPublishedAt(interview.publishedAt);

  return (
    <Link
      href={`/changemakers/${interview.handle}`}
      className="group block h-full rounded-[28px] border border-border/70 bg-gradient-to-br from-white via-card to-background p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_20px_60px_-40px_rgba(15,23,42,0.35)]"
    >
      <div className="flex h-full flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-start gap-4">
            {interview.photoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={interview.photoUrl}
                alt={interview.displayName}
                className="h-16 w-16 rounded-2xl border border-border/70 object-cover shadow-sm"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border/70 bg-gradient-to-br from-primary/10 to-secondary/10 text-lg font-semibold text-foreground/80 shadow-sm">
                {getInitials(interview.displayName)}
              </div>
            )}

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                  {interview.displayName}
                </h3>
                {interview.isFeatured && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-1 text-[11px] font-medium text-amber-700">
                    <Sparkles className="h-3.5 w-3.5" />
                    Featured
                  </span>
                )}
              </div>

              {interview.tagline && (
                <p className="mt-1 text-sm leading-6 text-muted-foreground line-clamp-3">
                  {interview.tagline}
                </p>
              )}
            </div>
          </div>

          <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-primary" />
        </div>

        <div className="mt-auto space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            {interview.locationText && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                {interview.locationText}
              </span>
            )}
            {publishedAt && (
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" />
                {publishedAt}
              </span>
            )}
          </div>

          {interview.focusAreas.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {interview.focusAreas.slice(0, 4).map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center rounded-full border border-primary/15 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
                >
                  {area}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
