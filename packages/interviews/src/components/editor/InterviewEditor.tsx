'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { Button } from '@platform/ui/components/button';
import { useAuth } from '@platform/auth';
import { useMyInterview } from '../../hooks/use-my-interview';
import {
  publishInterviewAction,
  unpublishInterviewAction,
} from '../../actions/interview-actions';
import { OnboardingWizard } from './OnboardingWizard';
import { HeaderEditor } from './HeaderEditor';
import { SectionEditor } from './SectionEditor';
import { LinksEditor } from './LinksEditor';

export function InterviewEditor() {
  const { user } = useAuth();
  const { data: interview, isLoading, refetch } = useMyInterview();
  const [pending, startTransition] = useTransition();

  if (isLoading) {
    return <div className="text-center py-12 text-muted-foreground">Loading…</div>;
  }

  if (!interview) {
    return <OnboardingWizard onCreated={() => refetch()} />;
  }

  const isPublic = interview.visibility === 'public';

  return (
    <div className="space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">My interview</h1>
          <p className="text-sm text-muted-foreground">
            Visibility: <span className="font-medium">{interview.visibility}</span> ·
            URL: <Link href={`/changemakers/${interview.handle}`} className="text-primary underline ml-1">
              /changemakers/{interview.handle}
            </Link>
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href={`/changemakers/${interview.handle}`}
            target="_blank"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <ExternalLink className="h-4 w-4" /> Preview
          </Link>
          <Button
            size="sm"
            variant={isPublic ? 'outline' : 'default'}
            disabled={pending || !user?.id}
            onClick={() =>
              startTransition(async () => {
                if (!user?.id) return;
                if (isPublic) {
                  await unpublishInterviewAction(interview.id, user.id);
                } else {
                  await publishInterviewAction(interview.id, user.id);
                }
                refetch();
              })
            }
          >
            {isPublic ? 'Unpublish' : 'Publish'}
          </Button>
        </div>
      </header>

      <HeaderEditor interview={interview} onSaved={() => refetch()} />

      <div className="space-y-4">
        {interview.sections
          .filter((s) => s.kind !== 'links')
          .map((s) => (
            <SectionEditor key={s.id} section={s} />
          ))}
        <LinksEditor interview={interview} />
      </div>
    </div>
  );
}
