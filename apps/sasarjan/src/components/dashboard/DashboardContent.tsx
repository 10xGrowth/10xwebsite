'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useUserProfiles } from '@platform/auth';
import { useMyPosts, usePermissions, getPostTypeConfig, POST_TYPE_CONFIGS } from '@platform/community';
import { cn } from '@platform/ui';
import { FileText, ThumbsUp, MessageSquare, AlertCircle, ArrowRight, PenSquare } from 'lucide-react';
import { Button } from '@platform/ui/components/button';
import { Badge } from '@platform/ui/components/badge';
import { formatDistanceToNow } from 'date-fns';
import { TYPE_ICONS, TYPE_COLORS } from '@platform/auth';

const PROFILE_TYPE_LABELS: Record<string, { greeting: string; description: string }> = {
  entrepreneur: {
    greeting: 'Builder Dashboard',
    description: 'Share ideas, post jobs, create events and drive solutions in the ecosystem.',
  },
  investor: {
    greeting: 'Investor Dashboard',
    description: 'Discover investment opportunities, post fellowships, and engage with ideas.',
  },
  student: {
    greeting: 'Learner Dashboard',
    description: 'Share your learning journey, explore internships, and connect with mentors.',
  },
  professional: {
    greeting: 'Professional Dashboard',
    description: 'Post problems, share knowledge, and create opportunities for the community.',
  },
};

export function DashboardContent({ className }: { className?: string }) {
  const { profiles } = useUserProfiles();
  const { allowedPostTypes, profileTypeSlug } = usePermissions();
  const { data: posts, isLoading } = useMyPosts();

  const primaryProfile = profiles.find((p) => p.isPrimary) ?? profiles[0];
  const hasProfiles = profiles.length > 0;
  const typeLabel = PROFILE_TYPE_LABELS[profileTypeSlug ?? ''];

  // Real stats from own posts
  const totalPosts = posts?.length ?? 0;
  const totalLikes = posts?.reduce((sum: number, p: any) => sum + (p.likesCount ?? 0), 0) ?? 0;
  const totalComments = posts?.reduce((sum: number, p: any) => sum + (p.commentsCount ?? 0), 0) ?? 0;

  const recentPosts = posts?.slice(0, 4) ?? [];

  // Quick action post types — show top types for this profile
  const quickActionTypes = allowedPostTypes
    .slice(0, 6)
    .map((t) => getPostTypeConfig(t))
    .filter(Boolean);

  const TypeIcon = profileTypeSlug ? TYPE_ICONS[profileTypeSlug as keyof typeof TYPE_ICONS] : null;
  const typeColor = profileTypeSlug ? TYPE_COLORS[profileTypeSlug as keyof typeof TYPE_COLORS] : null;

  return (
    <div className={cn('p-6 space-y-8', className)}>

      {/* Profile type banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-border bg-card p-6"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[80px] -mr-20 -mt-20 rounded-full pointer-events-none" />
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              {TypeIcon && typeColor && (
                <div className={cn('p-2 rounded-xl', typeColor.split(' ')[0], typeColor.split(' ')[1])}>
                  <TypeIcon className="h-5 w-5" />
                </div>
              )}
              <div>
                <h2 className="text-lg font-bold text-foreground">
                  {typeLabel?.greeting ?? 'My Dashboard'}
                </h2>
                {primaryProfile && (
                  <p className="text-xs text-muted-foreground">{primaryProfile.title}</p>
                )}
              </div>
            </div>
            <p className="text-sm text-muted-foreground max-w-lg">
              {typeLabel?.description ?? 'Welcome to your personal dashboard.'}
            </p>
          </div>
          {primaryProfile && (
            <Badge variant="outline" className="flex-shrink-0 capitalize text-xs">
              {profileTypeSlug ?? 'member'}
            </Badge>
          )}
        </div>
      </motion.div>

      {/* Complete profile nudge */}
      {!hasProfiles && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-3 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20"
        >
          <AlertCircle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">Complete your profile</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Create a profile to unlock personalized post types and community features.
            </p>
          </div>
          <Link href="/myprofile">
            <Button size="sm" variant="outline" className="flex-shrink-0 border-amber-500/30 text-amber-600 hover:bg-amber-500/10">
              Set up
            </Button>
          </Link>
        </motion.div>
      )}

      {/* Real stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        {[
          { label: 'Posts Published', value: isLoading ? '—' : totalPosts, icon: FileText, color: 'text-primary', bg: 'bg-primary/10' },
          { label: 'Likes Received', value: isLoading ? '—' : totalLikes, icon: ThumbsUp, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
          { label: 'Comments', value: isLoading ? '—' : totalComments, icon: MessageSquare, color: 'text-violet-500', bg: 'bg-violet-500/10' },
        ].map((stat) => (
          <div key={stat.label} className="bg-card rounded-2xl border border-border p-5 flex items-center gap-4">
            <div className={cn('p-3 rounded-xl', stat.bg, stat.color)}>
              <stat.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Quick actions */}
      {quickActionTypes.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-3xl border border-border p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-foreground">What would you like to share?</h3>
            <Link href="/community" className="text-xs text-primary hover:underline flex items-center gap-1">
              Go to community <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {quickActionTypes.map((config) => (
              <Link key={config.value} href="/community">
                <div className={cn(
                  'flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-border hover:border-current/20 transition-all cursor-pointer group',
                  config.bgColor, config.color
                )}>
                  <config.icon className="h-4 w-4 flex-shrink-0" />
                  <span className="text-xs font-medium truncate">{config.label}</span>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      )}

      {/* Recent posts */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-card rounded-3xl border border-border p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-foreground">Recent Posts</h3>
          <Link href="/dashboard/my-posts" className="text-xs text-primary hover:underline flex items-center gap-1">
            View all <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        {isLoading && (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-primary" />
          </div>
        )}

        {!isLoading && recentPosts.length === 0 && (
          <div className="text-center py-8 rounded-2xl border border-dashed border-border">
            <p className="text-sm text-muted-foreground mb-3">Nothing shared yet.</p>
            <Link href="/community">
              <Button variant="outline" size="sm" className="gap-2">
                <PenSquare className="h-4 w-4" />
                Share your first post
              </Button>
            </Link>
          </div>
        )}

        <div className="space-y-2">
          {recentPosts.map((post: any) => {
            const config = getPostTypeConfig(post.postType);
            return (
              <div key={post.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-muted/40 transition-colors">
                <div className={cn('p-2 rounded-lg flex-shrink-0', config.bgColor, config.color)}>
                  <config.icon className="h-3.5 w-3.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={cn('text-[10px] capitalize border-current/20', config.bgColor, config.color)}>
                      {config.label}
                    </Badge>
                    <span className="text-[11px] text-muted-foreground">
                      {post.createdAt ? formatDistanceToNow(new Date(post.createdAt), { addSuffix: true }) : ''}
                    </span>
                  </div>
                  {post.title && <p className="text-xs font-medium text-foreground mt-0.5 truncate">{post.title}</p>}
                  <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">{post.description}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0 text-xs text-muted-foreground">
                  <span className="flex items-center gap-0.5"><ThumbsUp className="h-3 w-3" />{post.likesCount}</span>
                  <span className="flex items-center gap-0.5"><MessageSquare className="h-3 w-3" />{post.commentsCount}</span>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
