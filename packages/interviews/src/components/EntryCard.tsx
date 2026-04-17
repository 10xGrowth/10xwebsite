'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@platform/ui';
import type { InterviewEntryRow, InterviewMediaRow, InterviewLinkRow } from '../hooks/use-interview';
import { MediaPlayer } from './MediaPlayer';

interface EntryCardProps {
  entry: InterviewEntryRow;
  media?: InterviewMediaRow[];
  links?: InterviewLinkRow[];
}

function formatRange(start: string | null, end: string | null): string | null {
  if (!start && !end) return null;
  const fmt = (s: string | null) => (s ? s.slice(0, 7) : '…');
  return `${fmt(start)} — ${fmt(end) === '…' ? 'present' : fmt(end)}`;
}

export function EntryCard({ entry, media = [], links = [] }: EntryCardProps) {
  const [expanded, setExpanded] = useState(false);
  const range = formatRange(entry.start_date, entry.end_date);
  const hasExpandable = (entry.body && entry.body.length > 180) || media.length > 0 || links.length > 0;
  const bodyPreview = entry.body && entry.body.length > 180 && !expanded
    ? `${entry.body.slice(0, 180)}…`
    : entry.body;

  return (
    <article className="bg-card rounded-2xl border border-border p-5 hover:border-primary/30 transition-colors">
      {range && (
        <div className="text-xs text-muted-foreground mb-1">{range}</div>
      )}
      {entry.title && (
        <h3 className="text-lg font-semibold text-foreground mb-2">{entry.title}</h3>
      )}
      {bodyPreview && (
        <p className="text-sm text-muted-foreground whitespace-pre-wrap mb-3">{bodyPreview}</p>
      )}

      {expanded && media.length > 0 && (
        <div className="space-y-3 mb-3">
          {media.map((m) => (
            <MediaPlayer key={m.id} url={m.url} kind={m.kind} thumbnailUrl={m.thumbnail_url} />
          ))}
        </div>
      )}

      {expanded && links.length > 0 && (
        <ul className="space-y-1 mb-3">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={l.url}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-primary underline break-all"
              >
                {l.label ?? l.url}
              </a>
            </li>
          ))}
        </ul>
      )}

      {hasExpandable && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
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
