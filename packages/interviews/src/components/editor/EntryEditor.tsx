'use client';

import { useState, useTransition } from 'react';
import { Button } from '@platform/ui/components/button';
import { Input } from '@platform/ui/components/input';
import { Textarea } from '@platform/ui/components/textarea';
import { useAuth } from '@platform/auth';
import type { InterviewEntryRow } from '../../hooks/use-interview';
import {
  createEntryAction,
  updateEntryAction,
  deleteEntryAction,
} from '../../actions/entry-actions';
import { MediaUploader } from './MediaUploader';

interface EntryEditorProps {
  sectionId: string;
  entry?: InterviewEntryRow;
  onClose: () => void;
}

export function EntryEditor({ sectionId, entry, onClose }: EntryEditorProps) {
  const { user } = useAuth();
  const [title, setTitle] = useState(entry?.title ?? '');
  const [body, setBody] = useState(entry?.body ?? '');
  const [startDate, setStartDate] = useState(entry?.start_date ?? '');
  const [endDate, setEndDate] = useState(entry?.end_date ?? '');
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="bg-card rounded-2xl border border-border p-4 space-y-3">
      <div>
        <label className="text-xs font-medium text-muted-foreground">Title</label>
        <Input value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-muted-foreground">Start (YYYY-MM)</label>
          <Input
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            placeholder="2020-01"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-muted-foreground">End (YYYY-MM)</label>
          <Input
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            placeholder="leave blank for present"
          />
        </div>
      </div>
      <div>
        <label className="text-xs font-medium text-muted-foreground">Body</label>
        <Textarea rows={5} value={body} onChange={(e) => setBody(e.target.value)} />
      </div>

      {entry && (
        <div>
          <label className="text-xs font-medium text-muted-foreground">Media</label>
          <MediaUploader entryId={entry.id} onUploaded={onClose} />
        </div>
      )}

      <div className="flex justify-end gap-2">
        {entry && (
          <Button
            variant="ghost"
            size="sm"
            disabled={pending}
            onClick={() =>
              startTransition(async () => {
                if (!user?.id) return;
                await deleteEntryAction(entry.id, user.id);
                onClose();
              })
            }
          >
            Delete
          </Button>
        )}
        <Button variant="ghost" size="sm" onClick={onClose}>
          Cancel
        </Button>
        <Button
          size="sm"
          disabled={pending || !user?.id}
          onClick={() =>
            startTransition(async () => {
              if (!user?.id) return;
              const payload = {
                title: title || null,
                body: body || null,
                startDate: startDate || null,
                endDate: endDate || null,
              };
              const res = entry
                ? await updateEntryAction(entry.id, user.id, payload)
                : await createEntryAction(user.id, {
                    sectionId,
                    kind: 'text',
                    position: 0,
                    metadata: {},
                    ...payload,
                  });
              if (res.success) {
                onClose();
              } else {
                setError(res.error ?? 'Save failed');
              }
            })
          }
        >
          {pending ? 'Saving…' : 'Save entry'}
        </Button>
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
