import { getPostTypeConfig } from '../lib/post-types';
import { PostMetadataDisplay } from './PostMetadataDisplay';
import { formatDistanceToNow } from 'date-fns';
import type { PostType } from '@platform/db';

export interface DirectoryPost {
  id: string;
  slug: string | null;
  title: string | null;
  description: string;
  postType: string;
  metadata: Record<string, unknown>;
  createdAt: Date | string | null;
  user: { fullName: string; avatarUrl: string | null };
}

interface DirectoryCardProps {
  post: DirectoryPost;
  href?: string;
}

export function DirectoryCard({ post, href }: DirectoryCardProps) {
  const typeConfig = getPostTypeConfig(post.postType);
  const cardHref = href ?? `/community/${post.slug ?? post.id}`;

  return (
    <a
      href={cardHref}
      className="block rounded-2xl border border-border bg-card hover:shadow-md transition-all duration-200 overflow-hidden group"
    >
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <div className={`flex items-center gap-2 text-xs font-medium ${typeConfig.color}`}>
            <typeConfig.icon className="h-4 w-4" />
            {typeConfig.label}
          </div>
          <span className="text-[10px] text-muted-foreground">
            {post.createdAt
              ? formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })
              : ''}
          </span>
        </div>

        {post.title && (
          <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors leading-tight mb-2">
            {post.title}
          </h3>
        )}

        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {post.description}
        </p>

        {post.metadata && Object.keys(post.metadata).length > 0 && (
          <PostMetadataDisplay
            postType={post.postType as PostType}
            metadata={post.metadata}
          />
        )}

        <div className="mt-4 flex items-center gap-2">
          <div className="h-5 w-5 rounded-full bg-primary/10 text-primary text-[9px] flex items-center justify-center font-bold">
            {post.user.fullName[0]}
          </div>
          <span className="text-xs text-muted-foreground">{post.user.fullName}</span>
        </div>
      </div>
    </a>
  );
}
