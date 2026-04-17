'use client';

import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { cn } from '@platform/ui';
import type { InterviewEntryRow, InterviewMediaRow, InterviewLinkRow } from '../hooks/use-interview';
import { MediaPlayer } from './MediaPlayer';

interface EntryCardProps {
  entry: InterviewEntryRow;
  media?: InterviewMediaRow[];
  links?: InterviewLinkRow[];
}

function formatMonthYear(value: string | null): string | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value.slice(0, 7);

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function formatRange(start: string | null, end: string | null): string | null {
  const startLabel = formatMonthYear(start);
  const endLabel = formatMonthYear(end);

  if (!startLabel && !endLabel) return null;
  if (startLabel && !endLabel) return `${startLabel} - Present`;
  if (!startLabel && endLabel) return `Until ${endLabel}`;
  if (startLabel === endLabel) return startLabel;

  return `${startLabel} - ${endLabel}`;
}

export function EntryCard({ entry, media = [], links = [] }: EntryCardProps) {
  const [expanded, setExpanded] = useState(false);
  const range = formatRange(entry.start_date, entry.end_date);
  const orderedMedia = [...media].sort((a, b) => a.position - b.position);
  const orderedLinks = [...links].sort((a, b) => a.position - b.position);
  const isLongBody = Boolean(entry.body && entry.body.length > 260);
  const bodyPreview = entry.body && isLongBody && !expanded
    ? `${entry.body.slice(0, 257).trimEnd()}...`
    : entry.body;

  return (
    <article className="rounded-[24px] border border-border/70 bg-background/80 p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          {entry.title && (
            <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              {entry.title}
            </h3>
          )}
          {range && (
            <div className="mt-2 inline-flex items-center rounded-full border border-secondary/15 bg-secondary/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-secondary">
              {range}
            </div>
          )}
        </div>
      </div>

      {bodyPreview && (
        <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-foreground/80 sm:text-base">
          {bodyPreview}
        </p>
      )}

      {orderedMedia.length > 0 && (
        <div className={cn('mt-5 grid gap-3', orderedMedia.length > 1 && 'md:grid-cols-2')}>
          {orderedMedia.map((item) => (
            <MediaPlayer
              key={item.id}
              url={item.url}
              kind={item.kind}
              thumbnailUrl={item.thumbnail_url}
              variant="entry"
            />
          ))}
        </div>
      )}

      {orderedLinks.length > 0 && (
        <div className="mt-5 flex flex-col gap-2">
          {orderedLinks.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-between gap-3 rounded-2xl border border-border/70 bg-card px-4 py-3 text-sm transition hover:border-primary/25 hover:bg-white"
            >
              <span className="min-w-0 truncate text-foreground">{link.label ?? link.url}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
            </a>
          ))}
        </div>
      )}

      {isLongBody && (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-border/70 px-3 py-1.5 text-xs font-medium text-muted-foreground transition hover:border-primary/20 hover:text-foreground"
        >
          <ChevronDown
            className={cn('h-3.5 w-3.5 transition-transform', expanded && 'rotate-180')}
          />
          {expanded ? 'Show less' : 'Show more'}
        </button>
      )}
    </article>
  );
}
