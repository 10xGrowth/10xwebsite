'use client';

import { useState, useTransition } from 'react';
import { Button } from '@platform/ui/components/button';
import { Input } from '@platform/ui/components/input';
import { Textarea } from '@platform/ui/components/textarea';
import { useAuth, useGlobalProfile } from '@platform/auth';
import { useAppConfig } from '@platform/config';
import { supabase } from '@platform/auth';
import { createInterviewAction } from '../../actions/interview-actions';
import { slugifyHandle, resolveUniqueHandle } from '../../lib/handle';

interface OnboardingWizardProps {
  onCreated?: () => void;
}

export function OnboardingWizard({ onCreated }: OnboardingWizardProps) {
  const { user } = useAuth();
  const { profile } = useGlobalProfile();
  const { slug } = useAppConfig();
  const [displayName, setDisplayName] = useState(profile?.fullName ?? '');
  const [tagline, setTagline] = useState('');
  const [location, setLocation] = useState(profile?.location ?? '');
  const [focusAreas, setFocusAreas] = useState('');
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="max-w-xl mx-auto bg-card rounded-2xl border border-border p-6 space-y-4">
      <header>
        <h2 className="text-xl font-semibold text-foreground">Start your interview</h2>
        <p className="text-sm text-muted-foreground">
          Just a few details to get going — you can flesh it out afterwards.
        </p>
      </header>

      <div>
        <label className="text-sm font-medium text-foreground">Your name</label>
        <Input value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
        <p className="text-xs text-muted-foreground mt-1">
          Your profile URL will be <span className="font-mono">/changemakers/{slugifyHandle(displayName) || '…'}</span>
        </p>
      </div>

      <div>
        <label className="text-sm font-medium text-foreground">Tagline</label>
        <Input
          value={tagline}
          onChange={(e) => setTagline(e.target.value)}
          placeholder="One line about what you do."
        />
      </div>

      <div>
        <label className="text-sm font-medium text-foreground">Location</label>
        <Input value={location} onChange={(e) => setLocation(e.target.value)} />
      </div>

      <div>
        <label className="text-sm font-medium text-foreground">Focus areas (comma-separated)</label>
        <Textarea
          rows={2}
          value={focusAreas}
          onChange={(e) => setFocusAreas(e.target.value)}
          placeholder="Environment, Education, Rural Development"
        />
      </div>

      <Button
        disabled={pending || !user?.id || !displayName.trim()}
        onClick={() =>
          startTransition(async () => {
            if (!user?.id) return;
            const { data: app } = await supabase
              .from('apps')
              .select('id')
              .eq('slug', slug)
              .single();
            if (!app) {
              setError('App not found');
              return;
            }
            const handle = await resolveUniqueHandle(displayName);
            const res = await createInterviewAction({
              userId: user.id,
              appId: app.id,
              handle,
              displayName: displayName.trim(),
              tagline: tagline.trim() || null,
              locationText: location.trim() || null,
              photoUrl: profile?.avatarUrl ?? null,
              introVideoUrl: null,
              introVideoKind: 'embed',
              focusAreas: focusAreas
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean),
              visibility: 'draft',
              summary: null,
            });
            if (res.success) {
              onCreated?.();
            } else {
              setError(res.error ?? 'Failed to create');
            }
          })
        }
      >
        {pending ? 'Creating…' : 'Create my interview'}
      </Button>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
