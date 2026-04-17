'use client';

import { useState, useTransition } from 'react';
import { Button } from '@platform/ui/components/button';
import { Input } from '@platform/ui/components/input';
import { Textarea } from '@platform/ui/components/textarea';
import { useAuth } from '@platform/auth';
import type { MappedInterview } from '../../hooks/use-interview';
import { updateInterviewAction } from '../../actions/interview-actions';
import { MediaUploader } from './MediaUploader';

interface HeaderEditorProps {
  interview: MappedInterview;
  onSaved?: () => void;
}

export function HeaderEditor({ interview, onSaved }: HeaderEditorProps) {
  const { user } = useAuth();
  const [displayName, setDisplayName] = useState(interview.displayName);
  const [tagline, setTagline] = useState(interview.tagline ?? '');
  const [location, setLocation] = useState(interview.locationText ?? '');
  const [photoUrl, setPhotoUrl] = useState(interview.photoUrl ?? '');
  const [introVideoUrl, setIntroVideoUrl] = useState(interview.introVideoUrl ?? '');
  const [focusAreas, setFocusAreas] = useState(interview.focusAreas.join(', '));
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium text-foreground">Display name</label>
        <Input value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
      </div>

      <div>
        <label className="text-sm font-medium text-foreground">Tagline</label>
        <Input
          value={tagline}
          onChange={(e) => setTagline(e.target.value)}
          placeholder="One sentence about the work you do."
        />
      </div>

      <div>
        <label className="text-sm font-medium text-foreground">Location</label>
        <Input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Bengaluru, Karnataka"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-foreground">Focus areas (comma-separated)</label>
        <Input
          value={focusAreas}
          onChange={(e) => setFocusAreas(e.target.value)}
          placeholder="Environment, Education, Rural Development"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-foreground">Profile photo URL</label>
        <Input value={photoUrl} onChange={(e) => setPhotoUrl(e.target.value)} />
        <p className="text-xs text-muted-foreground mt-1">
          Or upload a file — it'll populate this field.
        </p>
        <div className="mt-2">
          <MediaUploader
            interviewId={interview.id}
            onUploaded={() => onSaved?.()}
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-foreground">Intro video URL (YouTube / Vimeo)</label>
        <Input
          value={introVideoUrl}
          onChange={(e) => setIntroVideoUrl(e.target.value)}
          placeholder="https://youtube.com/watch?v=…"
        />
      </div>

      <Button
        type="button"
        disabled={pending || !user?.id}
        onClick={() =>
          startTransition(async () => {
            if (!user?.id) return;
            const res = await updateInterviewAction(interview.id, user.id, {
              displayName,
              tagline: tagline || null,
              locationText: location || null,
              photoUrl: photoUrl || null,
              introVideoUrl: introVideoUrl || null,
              introVideoKind: introVideoUrl ? 'embed' : interview.introVideoKind,
              focusAreas: focusAreas
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean),
            });
            if (res.success) {
              onSaved?.();
            } else {
              setError(res.error ?? 'Save failed');
            }
          })
        }
      >
        {pending ? 'Saving…' : 'Save header'}
      </Button>

      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
