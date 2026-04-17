'use client';

import { useState, useTransition } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@platform/ui/components/button';
import { Input } from '@platform/ui/components/input';
import type { MappedInterview } from '../../hooks/use-interview';
import { createLinkAction, deleteLinkAction } from '../../actions/media-actions';

interface LinksEditorProps {
  interview: MappedInterview;
}

export function LinksEditor({ interview }: LinksEditorProps) {
  const [url, setUrl] = useState('');
  const [label, setLabel] = useState('');
  const [pending, startTransition] = useTransition();

  const interviewLinks = interview.links.filter((l) => l.entry_id === null);

  return (
    <section className="border border-border rounded-2xl p-5 bg-card">
      <header className="mb-4">
        <h2 className="text-lg font-semibold text-foreground">Links</h2>
        <p className="text-sm text-muted-foreground">
          Where people can find you and your work.
        </p>
      </header>

      <ul className="space-y-2 mb-4">
        {interviewLinks.map((l) => (
          <li key={l.id} className="flex items-center justify-between gap-3 text-sm">
            <div className="min-w-0">
              <div className="font-medium text-foreground truncate">{l.label ?? l.url}</div>
              <a
                href={l.url}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-primary underline truncate block"
              >
                {l.url}
              </a>
            </div>
            <Button
              size="sm"
              variant="ghost"
              onClick={() =>
                startTransition(async () => {
                  await deleteLinkAction(l.id);
                })
              }
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </li>
        ))}
        {interviewLinks.length === 0 && (
          <li className="text-sm text-muted-foreground italic">No links yet.</li>
        )}
      </ul>

      <div className="flex gap-2">
        <Input
          placeholder="Label"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          className="flex-none w-40"
        />
        <Input
          placeholder="https://…"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <Button
          size="sm"
          disabled={pending || !url.trim()}
          onClick={() =>
            startTransition(async () => {
              const res = await createLinkAction({
                interviewId: interview.id,
                entryId: null,
                url: url.trim(),
                label: label.trim() || null,
                iconUrl: null,
                position: interviewLinks.length,
              });
              if (res.success) {
                setUrl('');
                setLabel('');
              }
            })
          }
        >
          <Plus className="h-4 w-4 mr-1" />
          Add
        </Button>
      </div>
    </section>
  );
}
