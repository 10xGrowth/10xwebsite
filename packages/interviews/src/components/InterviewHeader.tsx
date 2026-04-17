'use client';

import { MapPin, Sparkles } from 'lucide-react';
import { cn } from '@platform/ui';
import type { MappedInterview } from '../hooks/use-interview';
import { MediaPlayer } from './MediaPlayer';

interface InterviewHeaderProps {
  interview: MappedInterview;
}

export function InterviewHeader({ interview }: InterviewHeaderProps) {
  return (
    <header className="relative">
      {interview.introVideoUrl && (
        <div className="mb-6">
          <MediaPlayer
            url={interview.introVideoUrl}
            kind={interview.introVideoKind === 'upload' ? 'video' : 'embed'}
          />
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-6 items-start">
        {interview.photoUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={interview.photoUrl}
            alt={interview.displayName}
            className="h-28 w-28 rounded-2xl object-cover border border-border"
          />
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
              {interview.displayName}
            </h1>
            {interview.isFeatured && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 bg-amber-100 px-2 py-1 rounded-full">
                <Sparkles className="h-3.5 w-3.5" />
                Featured
              </span>
            )}
          </div>
          {interview.tagline && (
            <p className="text-lg text-muted-foreground mb-3">{interview.tagline}</p>
          )}
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            {interview.locationText && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                {interview.locationText}
              </span>
            )}
            {interview.focusAreas.length > 0 && (
              <span className="inline-flex flex-wrap gap-1.5">
                {interview.focusAreas.map((area) => (
                  <span
                    key={area}
                    className={cn(
                      'inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full',
                      'bg-primary/10 text-primary',
                    )}
                  >
                    {area}
                  </span>
                ))}
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
