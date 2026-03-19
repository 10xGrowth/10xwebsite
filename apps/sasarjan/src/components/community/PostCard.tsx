'use client';

import React from 'react';
import { Card, CardContent, CardFooter, CardHeader } from '@platform/ui/components/card';
import { Avatar, AvatarFallback, AvatarImage } from '@platform/ui/components/avatar';
import { Button } from '@platform/ui/components/button';
import { Badge } from '@platform/ui/components/badge';
import { ThumbsUp, MessageSquare, Share2, ExternalLink, MoreVertical } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { toggleLikeAction } from '@/app/community/actions';
import { useAuth } from '@platform/auth';
import { CommentSection } from './CommentSection';

interface PostCardProps {
  post: {
    id: string;
    title: string | null;
    description: string;
    imageUrl: string | null;
    linkUrl: string | null;
    postType: string;
    createdAt: Date | null;
    likesCount: number;
    user: {
      fullName: string;
      avatarUrl: string | null;
    };
    comments: any[];
    likes: { user_id: string }[];
  };
}

export function PostCard({ post }: PostCardProps) {
  const { user } = useAuth();
  const [showComments, setShowComments] = React.useState(false);
  const [optimisticLikes, setOptimisticLikes] = React.useState(post.likesCount);
  const [isLiked, setIsLiked] = React.useState(user ? post.likes?.some((l: any) => l.user_id === user.id) : false);

  const handleLike = async () => {
    if (!user) {
      alert('Please log in to like posts');
      return;
    }

    const newLiked = !isLiked;
    setIsLiked(newLiked);
    setOptimisticLikes(prev => newLiked ? prev + 1 : prev - 1);

    const result = await toggleLikeAction(post.id, user.id);
    if (!result.success) {
      // Revert optimistic update
      setIsLiked(!newLiked);
      setOptimisticLikes(prev => !newLiked ? prev + 1 : prev - 1);
      alert('Failed to toggle like');
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post.title || 'SaSarjan Community Post',
        text: post.description,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <Card className="mb-6 border-[#1A4D6F]/20 bg-[#0F172A]/40 backdrop-blur-sm text-white hover:border-purple-500/30 transition-all duration-300">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 border border-white/10">
            <AvatarImage src={post.user.avatarUrl || ''} />
            <AvatarFallback className="bg-purple-600 text-white">
              {post.user.fullName.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-semibold">{post.user.fullName}</span>
            <span className="text-xs text-white/50">
              {post.createdAt ? formatDistanceToNow(new Date(post.createdAt), { addSuffix: true }) : 'Just now'}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="capitalize bg-purple-500/10 text-purple-400 border-purple-500/20">
            {post.postType}
          </Badge>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-white/50 hover:text-white">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {post.title && <h3 className="text-lg font-bold leading-tight">{post.title}</h3>}
        <p className="text-sm text-white/80 whitespace-pre-wrap leading-relaxed">
          {post.description}
        </p>
        
        {post.imageUrl && (
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 group">
            <img 
              src={post.imageUrl} 
              alt={post.title || 'Post image'} 
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        )}
        
        {post.linkUrl && (
          <a 
            href={post.linkUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
          >
            <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400">
              <ExternalLink className="h-4 w-4" />
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-xs font-medium text-white/50 uppercase tracking-wider">Related Link</span>
              <span className="text-sm text-white truncate">{post.linkUrl}</span>
            </div>
          </a>
        )}
      </CardContent>
      
      <CardFooter className="flex flex-col border-t border-white/5 pt-4">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleLike}
              className={`gap-2 ${isLiked ? 'text-purple-400 bg-purple-500/10' : 'text-white/70 hover:text-purple-400 hover:bg-purple-500/10'}`}
            >
              <ThumbsUp className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
              <span className="text-xs font-semibold">{optimisticLikes}</span>
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setShowComments(!showComments)}
              className={`gap-2 ${showComments ? 'text-pink-400 bg-pink-500/10' : 'text-white/70 hover:text-pink-400 hover:bg-pink-500/10'}`}
            >
              <MessageSquare className="h-4 w-4" />
              <span className="text-xs font-semibold">{post.comments?.length || 0}</span>
            </Button>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleShare}
            className="text-white/70 hover:text-blue-400 hover:bg-blue-500/10"
          >
            <Share2 className="h-4 w-4" />
          </Button>
        </div>
        
        {showComments && (
          <div className="w-full animate-in fade-in slide-in-from-top-4 duration-500">
            <CommentSection postId={post.id} comments={post.comments} />
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
