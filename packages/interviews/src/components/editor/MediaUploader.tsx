'use client';

import { useState, useTransition } from 'react';
import { Upload } from 'lucide-react';
import { Button } from '@platform/ui/components/button';
import { Input } from '@platform/ui/components/input';
import { useAuth } from '@platform/auth';
import { uploadInterviewMedia, parseEmbedUrl } from '../../lib/media';
import { createMediaAction } from '../../actions/media-actions';

interface MediaUploaderProps {
  interviewId?: string;
  entryId?: string;
  onUploaded?: () => void;
}

export function MediaUploader({ interviewId, entryId, onUploaded }: MediaUploaderProps) {
  const { user } = useAuth();
  const [embedUrl, setEmbedUrl] = useState('');
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  async function handleFile(file: File) {
    if (!user?.id) return;
    setError(null);
    try {
      const kind = file.type.startsWith('image/')
        ? 'image'
        : file.type.startsWith('video/')
          ? 'video'
          : file.type.startsWith('audio/')
            ? 'audio'
            : 'image';
      const { url, storagePath } = await uploadInterviewMedia(user.id, file, { prefix: kind });
      const res = await createMediaAction({
        interviewId: interviewId ?? null,
        entryId: entryId ?? null,
        kind,
        url,
        storagePath,
        thumbnailUrl: null,
        transcriptText: null,
        durationSec: null,
        position: 0,
      });
      if (!res.success) throw new Error(res.error ?? 'Failed to save media');
      onUploaded?.();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  function handleEmbed() {
    if (!embedUrl.trim()) return;
    setError(null);
    startTransition(async () => {
      const parsed = parseEmbedUrl(embedUrl.trim());
      const res = await createMediaAction({
        interviewId: interviewId ?? null,
        entryId: entryId ?? null,
        kind: 'embed',
        url: embedUrl.trim(),
        storagePath: null,
        thumbnailUrl: null,
        transcriptText: null,
        durationSec: null,
        position: 0,
      });
      if (!res.success) {
        setError(res.error ?? 'Failed to save embed');
        return;
      }
      setEmbedUrl('');
      onUploaded?.();
      void parsed;
    });
  }

  return (
    <div className="space-y-3">
      <label className="block">
        <span className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-muted hover:bg-muted/70 cursor-pointer text-sm">
          <Upload className="h-4 w-4" />
          Upload file
          <input
            type="file"
            className="hidden"
            accept="image/*,video/*,audio/*"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void handleFile(f);
            }}
          />
        </span>
      </label>

      <div className="flex gap-2">
        <Input
          placeholder="Or paste a YouTube / Vimeo URL"
          value={embedUrl}
          onChange={(e) => setEmbedUrl(e.target.value)}
        />
        <Button type="button" size="sm" onClick={handleEmbed} disabled={pending || !embedUrl.trim()}>
          {pending ? 'Adding…' : 'Add'}
        </Button>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
