'use client';

import { ArrowUpRight } from 'lucide-react';
import { cn } from '@platform/ui';
import type { MappedInterview, InterviewSectionRow } from '../hooks/use-interview';
import { EntryCard } from './EntryCard';
import { AMAPanel } from './ama/AMAPanel';

interface SectionPanelProps {
  section: InterviewSectionRow;
  interview: MappedInterview;
}

const SECTION_META: Record<string, { label: string; tone: string }> = {
  past: {
    label: 'Origins',
    tone: 'border-secondary/15 bg-secondary/10 text-secondary',
  },
  present: {
    label: 'Right now',
    tone: 'border-primary/15 bg-primary/10 text-primary',
  },
  future: {
    label: 'What comes next',
    tone: 'border-secondary/15 bg-secondary/10 text-secondary',
  },
  support_requested: {
    label: 'Support needed',
    tone: 'border-primary/15 bg-primary/10 text-primary',
  },
  support_offered: {
    label: 'Support offered',
    tone: 'border-secondary/15 bg-secondary/10 text-secondary',
  },
  links: {
    label: 'Where to connect',
    tone: 'border-primary/15 bg-primary/10 text-primary',
  },
  ama: {
    label: 'Community Q&A',
    tone: 'border-secondary/15 bg-secondary/10 text-secondary',
  },
};

function getSectionMeta(kind: string) {
  return (
    SECTION_META[kind] ?? {
      label: kind.replace(/_/g, ' '),
      tone: 'border-primary/15 bg-primary/10 text-primary',
    }
  );
}

export function SectionPanel({ section, interview }: SectionPanelProps) {
  const sectionLinks = interview.links
    .filter((link) => link.entry_id === null)
    .sort((a, b) => a.position - b.position);
  const sectionMeta = getSectionMeta(section.kind);
  const sectionCount = section.entries.length;

  return (
    <section
      id={`section-${section.kind}`}
      className="scroll-mt-32 rounded-[28px] border border-border/70 bg-card/80 p-6 shadow-sm backdrop-blur-sm sm:p-8"
    >
      <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-3xl">
          <span
            className={cn(
              'inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-[0.22em]',
              sectionMeta.tone,
            )}
          >
            {sectionMeta.label}
          </span>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {section.title}
          </h2>
          {section.description && (
            <p className="mt-2 text-sm leading-7 text-muted-foreground sm:text-base">
              {section.description}
            </p>
          )}
        </div>

        <div className="text-sm text-muted-foreground">
          {section.kind === 'links'
            ? `${sectionLinks.length} ${sectionLinks.length === 1 ? 'link' : 'links'}`
            : section.kind === 'ama'
              ? 'Open conversation'
              : `${sectionCount} ${sectionCount === 1 ? 'story' : 'stories'}`}
        </div>
      </header>

      {section.kind === 'ama' ? (
        <div className="rounded-2xl border border-border/60 bg-background/70 p-1">
          <AMAPanel interviewId={interview.id} ownerId={interview.userId} />
        </div>
      ) : section.kind === 'links' ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {sectionLinks.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full items-start justify-between gap-3 rounded-2xl border border-border/70 bg-background/80 px-4 py-4 transition hover:border-primary/25 hover:bg-white"
            >
              <div className="min-w-0">
                <div className="text-sm font-medium text-foreground">
                  {link.label ?? link.url}
                </div>
                <div className="mt-1 text-sm text-muted-foreground break-all">{link.url}</div>
              </div>
              <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
            </a>
          ))}
          {sectionLinks.length === 0 && (
            <div className="rounded-2xl border border-dashed border-border/80 bg-background/60 px-4 py-8 text-sm text-muted-foreground">
              No links yet.
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {section.entries.length === 0 && (
            <p className="rounded-2xl border border-dashed border-border/80 bg-background/60 px-4 py-6 text-sm italic text-muted-foreground">
              Nothing here yet.
            </p>
          )}
          {section.entries.map((entry) => {
            const entryMedia = interview.media
              .filter((media) => media.entry_id === entry.id)
              .sort((a, b) => a.position - b.position);
            const entryLinks = interview.links
              .filter((link) => link.entry_id === entry.id)
              .sort((a, b) => a.position - b.position);

            return (
              <EntryCard
                key={entry.id}
                entry={entry}
                media={entryMedia}
                links={entryLinks}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
