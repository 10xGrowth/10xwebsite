'use client';

import {
  ArrowRight,
  CalendarDays,
  Clapperboard,
  MapPin,
  NotebookText,
  Sparkles,
} from 'lucide-react';
import { cn } from '@platform/ui';
import type { MappedInterview } from '../hooks/use-interview';
import { MediaPlayer } from './MediaPlayer';

interface InterviewHeaderProps {
  interview: MappedInterview;
}

function formatPublishedAt(value: string | null) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

function getLeadParagraph(interview: MappedInterview) {
  const fallbackEntry = interview.sections
    .flatMap((section) => section.entries)
    .map((entry) => entry.body?.trim())
    .find(Boolean);

  const text = interview.summary?.trim() || fallbackEntry || null;
  if (!text) return null;
  return text.length > 220 ? `${text.slice(0, 217).trimEnd()}...` : text;
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0]?.toUpperCase())
    .filter(Boolean)
    .slice(0, 2)
    .join('');
}

export function InterviewHeader({ interview }: InterviewHeaderProps) {
  const publishedAt = formatPublishedAt(interview.publishedAt);
  const leadParagraph = getLeadParagraph(interview);
  const storySectionCount = interview.sections.filter((section) => section.entries.length > 0).length;
  const milestoneCount = interview.sections.reduce((count, section) => count + section.entries.length, 0);
  const mediaCount = interview.media.length + (interview.introVideoUrl ? 1 : 0);
  const firstStorySection = interview.sections.find(
    (section) => section.entries.length > 0 && section.kind !== 'links' && section.kind !== 'ama',
  );
  const hasLinksSection = interview.sections.some((section) => section.kind === 'links');

  const highlights = [
    { label: 'Chapters', value: storySectionCount, icon: NotebookText },
    { label: 'Milestones', value: milestoneCount, icon: CalendarDays },
    { label: 'Media', value: mediaCount, icon: Clapperboard },
  ];

  return (
    <header className="relative overflow-hidden rounded-[32px] border border-border/70 bg-gradient-to-br from-white via-background to-primary/[0.07] p-6 shadow-[0_24px_80px_-48px_rgba(15,23,42,0.35)] sm:p-8 lg:p-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.12),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(249,115,22,0.12),transparent_30%)]" />

      <div
        className={cn(
          'relative grid gap-8',
          interview.introVideoUrl
            ? 'xl:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] xl:items-start'
            : 'max-w-4xl',
        )}
      >
        <div className="space-y-6">
          <div className="inline-flex items-center rounded-full border border-primary/15 bg-white/80 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-primary/80 backdrop-blur">
            Changemaker profile
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            {interview.photoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={interview.photoUrl}
                alt={interview.displayName}
                className="h-24 w-24 rounded-[24px] border border-border/70 object-cover shadow-sm sm:h-28 sm:w-28"
              />
            ) : (
              <div className="flex h-24 w-24 items-center justify-center rounded-[24px] border border-border/70 bg-gradient-to-br from-primary/10 to-secondary/10 text-2xl font-semibold text-foreground/80 shadow-sm sm:h-28 sm:w-28">
                {getInitials(interview.displayName)}
              </div>
            )}

            <div className="min-w-0 flex-1 space-y-4">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                    {interview.displayName}
                  </h1>
                  {interview.isFeatured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-700">
                      <Sparkles className="h-3.5 w-3.5" />
                      Featured
                    </span>
                  )}
                </div>

                {interview.tagline && (
                  <p className="max-w-2xl text-base font-medium leading-7 text-foreground/70 sm:text-lg">
                    {interview.tagline}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                {interview.locationText && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-white/75 px-3 py-1.5">
                    <MapPin className="h-4 w-4" />
                    {interview.locationText}
                  </span>
                )}
                {publishedAt && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-white/75 px-3 py-1.5">
                    <CalendarDays className="h-4 w-4" />
                    Published {publishedAt}
                  </span>
                )}
              </div>
            </div>
          </div>

          {leadParagraph && (
            <p className="max-w-3xl text-sm leading-8 text-foreground/80 sm:text-base">
              {leadParagraph}
            </p>
          )}

          {interview.focusAreas.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {interview.focusAreas.map((area) => (
                <span
                  key={area}
                  className={cn(
                    'inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium',
                    'border-primary/15 bg-primary/10 text-primary',
                  )}
                >
                  {area}
                </span>
              ))}
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-3">
            {highlights.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="rounded-2xl border border-white/70 bg-white/75 p-4 shadow-sm backdrop-blur"
              >
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon className="h-4 w-4 text-primary" />
                  {label}
                </div>
                <div className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                  {value}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            {firstStorySection && (
              <a
                href={`#section-${firstStorySection.kind}`}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
              >
                Read the story
                <ArrowRight className="h-4 w-4" />
              </a>
            )}
            {hasLinksSection && (
              <a
                href="#section-links"
                className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-white/80 px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-primary/20 hover:text-primary"
              >
                Ways to connect
              </a>
            )}
          </div>
        </div>

        {interview.introVideoUrl && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-medium text-foreground/70">
              <Clapperboard className="h-4 w-4 text-primary" />
              Featured intro
            </div>
            <MediaPlayer
              url={interview.introVideoUrl}
              kind={interview.introVideoKind === 'upload' ? 'video' : 'embed'}
              variant="hero"
            />
          </div>
        )}
      </div>
    </header>
  );
}
