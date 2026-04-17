'use client';

import { cn } from '@platform/ui';
import { parseEmbedUrl } from '../lib/media';

interface MediaPlayerProps {
  url: string;
  kind: string; // image, video, audio, embed
  thumbnailUrl?: string | null;
  className?: string;
  variant?: 'hero' | 'entry';
}

const frameStyles = {
  hero:
    'rounded-[28px] border border-border/70 bg-slate-950/95 shadow-[0_24px_70px_-36px_rgba(15,23,42,0.75)]',
  entry: 'rounded-2xl border border-border/70 bg-slate-950/90 shadow-sm',
} satisfies Record<NonNullable<MediaPlayerProps['variant']>, string>;

const mediaStyles = {
  hero: 'block w-full min-h-[18rem] max-h-[34rem] object-contain',
  entry: 'block w-full max-h-[26rem] object-contain',
} satisfies Record<NonNullable<MediaPlayerProps['variant']>, string>;

export function MediaPlayer({
  url,
  kind,
  thumbnailUrl,
  className,
  variant = 'entry',
}: MediaPlayerProps) {
  if (kind === 'image') {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <div className={cn('overflow-hidden', frameStyles[variant], className)}>
        <img
          src={url}
          alt=""
          loading="lazy"
          className={cn(mediaStyles[variant], variant === 'entry' && 'bg-muted/20')}
        />
      </div>
    );
  }

  if (kind === 'audio') {
    return (
      <div className={cn('rounded-2xl border border-border/70 bg-card p-4', className)}>
        <audio controls src={url} className="w-full" />
      </div>
    );
  }

  if (kind === 'video') {
    return (
      <div className={cn('overflow-hidden', frameStyles[variant], className)}>
        <video
          controls
          src={url}
          poster={thumbnailUrl ?? undefined}
          className={cn(mediaStyles[variant], 'bg-black')}
        />
      </div>
    );
  }

  // embed (YouTube / Vimeo / other)
  const parsed = parseEmbedUrl(url);
  if (parsed.kind === 'youtube' || parsed.kind === 'vimeo') {
    return (
      <div
        className={cn(
          'relative w-full overflow-hidden aspect-video',
          variant === 'hero' && 'min-h-[18rem]',
          frameStyles[variant],
          className,
        )}
      >
        <iframe
          src={parsed.embedUrl}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className={cn(
        'inline-flex items-center rounded-xl border border-border/70 bg-card px-4 py-3 text-sm text-primary underline-offset-4 transition hover:border-primary/25 hover:underline break-all',
        className,
      )}
    >
      {url}
    </a>
  );
}
