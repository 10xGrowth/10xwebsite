'use client';

import type { MappedInterview, InterviewSectionRow } from '../hooks/use-interview';
import { EntryCard } from './EntryCard';
import { AMAPanel } from './ama/AMAPanel';

interface SectionPanelProps {
  section: InterviewSectionRow;
  interview: MappedInterview;
}

export function SectionPanel({ section, interview }: SectionPanelProps) {
  const sectionLinks = interview.links.filter((l) => l.entry_id === null);

  return (
    <section id={`section-${section.kind}`} className="scroll-mt-24">
      <header className="mb-5">
        <h2 className="text-2xl font-semibold text-foreground mb-1">{section.title}</h2>
        {section.description && (
          <p className="text-sm text-muted-foreground">{section.description}</p>
        )}
      </header>

      {section.kind === 'ama' ? (
        <AMAPanel interviewId={interview.id} ownerId={interview.userId} />
      ) : section.kind === 'links' ? (
        <ul className="space-y-2">
          {sectionLinks.map((l) => (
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
          {sectionLinks.length === 0 && (
            <li className="text-sm text-muted-foreground">No links yet.</li>
          )}
        </ul>
      ) : (
        <div className="space-y-4">
          {section.entries.length === 0 && (
            <p className="text-sm text-muted-foreground italic">Nothing here yet.</p>
          )}
          {section.entries.map((e) => {
            const entryMedia = interview.media.filter((m) => m.entry_id === e.id);
            const entryLinks = interview.links.filter((l) => l.entry_id === e.id);
            return <EntryCard key={e.id} entry={e} media={entryMedia} links={entryLinks} />;
          })}
        </div>
      )}
    </section>
  );
}
