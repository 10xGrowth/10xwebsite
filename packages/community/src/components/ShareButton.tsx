'use client';

import { useState } from 'react';
import { Share2, Check } from 'lucide-react';

interface ShareButtonProps {
  postId: string;
  title?: string | null;
  description: string;
}

export function ShareButton({ postId, title, description }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = `${window.location.origin}/community/${postId}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: title ?? 'Community Post', text: description, url });
      } catch {
        // user cancelled
      }
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleShare}
      className="flex items-center gap-1 p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors text-xs"
      aria-label="Share post"
    >
      {copied ? <Check className="h-4 w-4 text-green-500" /> : <Share2 className="h-4 w-4" />}
      {copied && <span className="text-green-500">Copied!</span>}
    </button>
  );
}
