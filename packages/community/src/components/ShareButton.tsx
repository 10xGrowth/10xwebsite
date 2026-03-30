'use client';
import { useState } from 'react';
import { Share2, Check, Link as LinkIcon, Twitter, Linkedin, MessageCircle } from 'lucide-react';
import { useToast } from '@platform/ui';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@platform/ui/components/dropdown-menu';

interface ShareButtonProps {
  postId: string;
  title?: string | null;
  description: string;
}

export function ShareButton({ postId, title, description }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopyLink = async () => {
    const url = `${window.location.origin}/community/${postId}`;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    toast({
      title: 'Link Copied!',
      description: 'The post link has been copied to your clipboard.',
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const getShareUrl = () => `${window.location.origin}/community/${postId}`;
  const shareText = encodeURIComponent(title ? `${title} - ${description.slice(0, 100)}...` : description.slice(0, 100));

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          aria-label="Share post"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-green-500" /> : <Share2 className="h-3.5 w-3.5" />}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48 bg-card border-border shadow-lg">
        <DropdownMenuItem onClick={handleCopyLink} className="cursor-pointer py-2 focus:bg-primary/10">
          <LinkIcon className="mr-2 h-4 w-4 text-muted-foreground" />
          <span>Copy Link</span>
        </DropdownMenuItem>
        
        <DropdownMenuItem 
          onClick={() => window.open(`https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(getShareUrl())}`, '_blank')}
          className="cursor-pointer py-2 focus:bg-primary/10"
        >
          <Twitter className="mr-2 h-4 w-4 text-[#1DA1F2]" />
          <span>Share on Twitter</span>
        </DropdownMenuItem>

        <DropdownMenuItem 
          onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(getShareUrl())}`, '_blank')}
          className="cursor-pointer py-2 focus:bg-primary/10"
        >
          <Linkedin className="mr-2 h-4 w-4 text-[#0A66C2]" />
          <span>Share on LinkedIn</span>
        </DropdownMenuItem>
        
        <DropdownMenuItem 
          onClick={() => window.open(`https://api.whatsapp.com/send?text=${shareText} ${encodeURIComponent(getShareUrl())}`, '_blank')}
          className="cursor-pointer py-2 focus:bg-primary/10"
        >
          <MessageCircle className="mr-2 h-4 w-4 text-[#25D366]" />
          <span>Share via WhatsApp</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
