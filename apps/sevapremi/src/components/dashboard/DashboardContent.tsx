'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useUserProfiles } from '@platform/auth';
import { useMyPosts, usePermissions } from '@platform/community';
import { cn } from '@platform/ui';
import { FileText, ThumbsUp, MessageSquare, AlertCircle, ArrowRight, PenSquare, Users, Target } from 'lucide-react';
import { Button } from '@platform/ui/components/button';

const PROFILE_TYPE_LABELS: Record<string, { greeting: string; description: string }> = {
  volunteer: {
    greeting: 'Volunteer Dashboard',
    description: 'Join Circles, post updates, and track the impact you are making in your community.',
  },
  organizer: {
    greeting: 'Organizer Dashboard',
    description: 'Create and manage Circles, recruit members, and drive collective action.',
  },
  donor: {
    greeting: 'Donor Dashboard',
    description: 'Support Circles with donations, track impact, and discover causes you care about.',
  },
  ngo: {
    greeting: 'NGO Dashboard',
    description: 'Launch initiatives, manage Circles at scale, and coordinate with volunteers.',
  },
  entrepreneur: {
    greeting: 'Builder Dashboard',
    description: 'Share ideas, create solutions, and drive impact through Circles.',
  },
  investor: {
    greeting: 'Investor Dashboard',
    description: 'Discover impactful Circles, fund causes, and track community outcomes.',
  },
  student: {
    greeting: 'Learner Dashboard',
    description: 'Join Circles, volunteer, and build your impact portfolio.',
  },
  professional: {
    greeting: 'Professional Dashboard',
    description: 'Lend your expertise to Circles, mentor volunteers, and lead initiatives.',
  },
};

export function DashboardContent({ className }: { className?: string }) {
  const { profiles } = useUserProfiles();
  const { profileTypeSlug } = usePermissions();
  const { data: posts, isLoading } = useMyPosts();

  const primaryProfile = profiles.find((p) => p.isPrimary) ?? profiles[0];
  const hasProfiles = profiles.length > 0;
  const typeLabel = PROFILE_TYPE_LABELS[profileTypeSlug ?? ''];

  const totalPosts = posts?.length ?? 0;
  const totalLikes = posts?.reduce((sum, p) => sum + (p.likesCount ?? 0), 0) ?? 0;
  const totalComments = posts?.reduce((sum, p) => sum + (p.commentsCount ?? 0), 0) ?? 0;

  return (
    <div className={cn('p-6 space-y-8', className)}>
      {/* Profile type banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-border bg-card p-6"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[80px] -mr-20 -mt-20 rounded-full pointer-events-none" />
        <div className="relative">
          <h2 className="text-lg font-bold text-foreground">
            {typeLabel?.greeting ?? 'My Dashboard'}
          </h2>
          {primaryProfile && (
            <p className="text-xs text-muted-foreground">{primaryProfile.title}</p>
          )}
          <p className="text-sm text-muted-foreground max-w-lg mt-1">
            {typeLabel?.description ?? 'Welcome to your personal dashboard.'}
          </p>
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
              Create a profile to join Circles and participate in the community.
            </p>
          </div>
          <Link href="/myprofile">
            <Button size="sm" variant="outline" className="flex-shrink-0 border-amber-500/30 text-amber-600 hover:bg-amber-500/10">
              Set up
            </Button>
          </Link>
        </motion.div>
      )}

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="grid grid-cols-1 sm:grid-cols-4 gap-4"
      >
        {[
          { label: 'My Circles', value: '—', icon: Users, color: 'text-seva-primary', bg: 'bg-seva-primary/10' },
          { label: 'Posts', value: isLoading ? '—' : totalPosts, icon: FileText, color: 'text-primary', bg: 'bg-primary/10' },
          { label: 'Likes', value: isLoading ? '—' : totalLikes, icon: ThumbsUp, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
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
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        <Link href="/circles/create" className="bg-card rounded-2xl border border-border p-6 hover:border-seva-primary/30 transition-colors group">
          <Target className="h-8 w-8 text-seva-primary mb-3" />
          <h3 className="font-semibold text-foreground mb-1">Start a Circle</h3>
          <p className="text-sm text-muted-foreground">Organize a cause and invite your community to join.</p>
          <span className="text-xs text-seva-primary mt-3 inline-flex items-center gap-1 group-hover:gap-2 transition-all">
            Get started <ArrowRight className="h-3 w-3" />
          </span>
        </Link>
        <Link href="/circles" className="bg-card rounded-2xl border border-border p-6 hover:border-seva-secondary/30 transition-colors group">
          <Users className="h-8 w-8 text-seva-secondary mb-3" />
          <h3 className="font-semibold text-foreground mb-1">Browse Circles</h3>
          <p className="text-sm text-muted-foreground">Discover active Circles near you and join the action.</p>
          <span className="text-xs text-seva-secondary mt-3 inline-flex items-center gap-1 group-hover:gap-2 transition-all">
            Explore <ArrowRight className="h-3 w-3" />
          </span>
        </Link>
      </motion.div>

      {/* No posts yet */}
      {!isLoading && totalPosts === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-card rounded-3xl border border-border p-6"
        >
          <div className="text-center py-8 rounded-2xl border border-dashed border-border">
            <p className="text-sm text-muted-foreground mb-3">No posts yet. Share updates in your Circles or the community.</p>
            <Link href="/community">
              <Button variant="outline" size="sm" className="gap-2">
                <PenSquare className="h-4 w-4" />
                Share your first post
              </Button>
            </Link>
          </div>
        </motion.div>
      )}
    </div>
  );
}
