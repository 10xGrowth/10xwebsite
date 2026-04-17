'use client';

import { useState } from 'react';
import { Plus, Pencil } from 'lucide-react';
import { Button } from '@platform/ui/components/button';
import type { InterviewSectionRow } from '../../hooks/use-interview';
import { EntryEditor } from './EntryEditor';

interface SectionEditorProps {
  section: InterviewSectionRow;
}

export function SectionEditor({ section }: SectionEditorProps) {
  const [addingEntry, setAddingEntry] = useState(false);
  const [editingEntryId, setEditingEntryId] = useState<string | null>(null);

  return (
    <section className="border border-border rounded-2xl p-5 bg-card">
      <header className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">{section.title}</h2>
          {section.description && (
            <p className="text-sm text-muted-foreground">{section.description}</p>
          )}
        </div>
        {section.kind !== 'ama' && (
          <Button size="sm" variant="outline" onClick={() => setAddingEntry(true)}>
            <Plus className="h-4 w-4 mr-1" /> Add entry
          </Button>
        )}
      </header>

      {section.kind === 'ama' && (
        <p className="text-sm text-muted-foreground italic">
          Questions from the community appear here on your public page — you can answer them there.
        </p>
      )}

      <div className="space-y-3">
        {section.entries.map((e) =>
          editingEntryId === e.id ? (
            <EntryEditor
              key={e.id}
              sectionId={section.id}
              entry={e}
              onClose={() => setEditingEntryId(null)}
            />
          ) : (
            <div key={e.id} className="flex items-start justify-between gap-3 py-2 border-b border-border last:border-0">
              <div className="min-w-0">
                <div className="text-sm font-medium text-foreground">{e.title ?? 'Untitled'}</div>
                {e.body && (
                  <p className="text-xs text-muted-foreground line-clamp-2">{e.body}</p>
                )}
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setEditingEntryId(e.id)}
              >
                <Pencil className="h-3.5 w-3.5" />
              </Button>
            </div>
          ),
        )}

        {addingEntry && (
          <EntryEditor sectionId={section.id} onClose={() => setAddingEntry(false)} />
        )}
      </div>
    </section>
  );
}
