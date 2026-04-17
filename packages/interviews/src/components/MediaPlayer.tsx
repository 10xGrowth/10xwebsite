'use client';

import { parseEmbedUrl } from '../lib/media';

interface MediaPlayerProps {
  url: string;
  kind: string; // image, video, audio, embed
  thumbnailUrl?: string | null;
  className?: string;
}

export function MediaPlayer({ url, kind, thumbnailUrl, className }: MediaPlayerProps) {
  if (kind === 'image') {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={url} alt="" className={className ?? 'rounded-xl w-full'} />;
  }

  if (kind === 'audio') {
    return <audio controls src={url} className={className ?? 'w-full'} />;
  }

  if (kind === 'video') {
    return (
      <video
        controls
        src={url}
        poster={thumbnailUrl ?? undefined}
        className={className ?? 'rounded-xl w-full'}
      />
    );
  }

  // embed (YouTube / Vimeo / other)
  const parsed = parseEmbedUrl(url);
  if (parsed.kind === 'youtube' || parsed.kind === 'vimeo') {
    return (
      <div className={className ?? 'relative w-full aspect-video rounded-xl overflow-hidden'}>
        <iframe
          src={parsed.embedUrl}
          className="absolute inset-0 w-full h-full"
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
      className="text-primary underline break-all"
    >
      {url}
    </a>
  );
}
