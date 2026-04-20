'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@platform/auth';
import { cn, useToast } from '@platform/ui';
import { Button } from '@platform/ui/components/button';
import { MapPin, Users, Calendar, Share2, RefreshCw } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useCircleDetail } from '../hooks/use-circle-detail';
import { getCategoryConfig } from '../lib/categories';
import { MilestoneTracker } from './MilestoneTracker';
import { JoinCircleButton } from './JoinCircleButton';

interface CircleMember {
  id: string;
  userId: string;
  role: string;
  joinedAt: string;
  user: { fullName: string; avatarUrl: string | null };
}

interface CircleMilestoneData {
  id: string;
  title: string;
  description: string | null;
  targetDate: string | null;
  status: string;
  sortOrder: number;
  createdAt: string;
}

interface CircleFundData {
  id: string;
  targetAmount: number;
  raisedAmount: number;
  currency: string;
  isActive: boolean;
}

interface CircleData {
  id: string;
  slug: string | null;
  publicId: string | null;
  title: string;
  description: string;
  category: string;
  status: string;
  location: string | null;
  state: string | null;
  city: string | null;
  targetMembers: number | null;
  imageUrl: string | null;
  metadata: Record<string, unknown>;
  startDate: string | null;
  endDate: string | null;
  parentCircleId: string | null;
  createdAt: string;
  updatedAt: string;
  appId: string;
  creatorId: string;
  creator: { id: string; fullName: string; avatarUrl: string | null };
  members: CircleMember[];
  memberCount: number;
  milestones: CircleMilestoneData[];
  fund: CircleFundData | null;
}

interface CircleDetailProps {
  idOrSlug: string;
}

export function CircleDetail({ idOrSlug }: CircleDetailProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const { data, isLoading } = useCircleDetail(idOrSlug);
  const circle = data as CircleData | null | undefined;
  const [showAllMembers, setShowAllMembers] = useState(false);

  const handleInvite = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: circle?.title || 'Join this Circle',
          text: `Check out and join this community circle: ${circle?.title}`,
          url: url,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        toast({
          title: 'Link Copied',
          description: 'The invite link has been copied to your clipboard.',
        });
      } catch (err) {
        console.error('Error copying to clipboard:', err);
        toast({
          variant: 'destructive',
          title: 'Copy Failed',
          description: 'Could not copy link to clipboard.',
        });
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary" />
      </div>
    );
  }

  if (!circle) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground">Circle not found.</p>
      </div>
    );
  }

  const category = getCategoryConfig(circle.category);
  const CategoryIcon = category.icon;
  const isMember = circle.members.some((m) => m.userId === user?.id);
  const fundProgress = circle.fund
    ? Math.round((circle.fund.raisedAmount / circle.fund.targetAmount) * 100)
    : null;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <span className={cn('inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full', category.bgColor, category.color)}>
            <CategoryIcon className="h-4 w-4" />
            {category.label}
          </span>
          <span className="text-xs text-muted-foreground capitalize px-2 py-1 bg-muted rounded-full">
            {circle.status}
          </span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
          {circle.title}
        </h1>

        <p className="text-muted-foreground leading-relaxed mb-4">
          {circle.description}
        </p>

        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          {circle.location && (
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4" />
              {circle.location}
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <Users className="h-4 w-4" />
            {circle.memberCount}{circle.targetMembers ? `/${circle.targetMembers}` : ''} members
          </span>
          {circle.startDate && circle.endDate ? (
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {new Date(circle.startDate).toLocaleDateString()} – {new Date(circle.endDate).toLocaleDateString()}
            </span>
          ) : (
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              Created {circle.createdAt ? formatDistanceToNow(new Date(circle.createdAt), { addSuffix: true }) : ''}
            </span>
          )}
        </div>
      </div>

      {/* Action bar */}
      <div className="flex items-center gap-3 subscribe-button-container flex-wrap">
        <JoinCircleButton circleId={circle.id} isMember={isMember} />
        <Button variant="outline" onClick={handleInvite} className="gap-2 group">
          <Share2 className="h-4 w-4 transition-transform group-hover:scale-110" />
          Invite others
        </Button>
        {user?.id === circle.creatorId && (
          <Link href={`/circles/new?renew=${circle.publicId ?? circle.id}`}>
            <Button variant="outline" className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Start new cycle
            </Button>
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="md:col-span-2 space-y-6">
          {/* Milestones */}
          {circle.milestones.length > 0 && (
            <div className="bg-card rounded-2xl border border-border p-6">
              <h2 className="text-sm font-semibold text-foreground mb-4">
                Milestones ({circle.milestones.filter((m) => m.status === 'completed').length}/{circle.milestones.length})
              </h2>
              <MilestoneTracker milestones={circle.milestones} />
            </div>
          )}

          {/* Activity feed placeholder */}
          <div className="bg-card rounded-2xl border border-border p-6">
            <h2 className="text-sm font-semibold text-foreground mb-4">Activity</h2>
            <p className="text-sm text-muted-foreground text-center py-8">
              Circle updates will appear here.
            </p>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Fund progress */}
          {circle.fund && fundProgress !== null && (
            <div className="bg-card rounded-2xl border border-border p-5">
              <h3 className="text-sm font-semibold text-foreground mb-3">Funds</h3>
              <div className="text-2xl font-bold text-foreground mb-1">
                {circle.fund.currency === 'INR' ? '\u20B9' : '$'}
                {(circle.fund.raisedAmount / 100).toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground mb-3">
                raised of {circle.fund.currency === 'INR' ? '\u20B9' : '$'}
                {(circle.fund.targetAmount / 100).toLocaleString()} goal
              </p>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden mb-2">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all"
                  style={{ width: `${Math.min(fundProgress, 100)}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground">{fundProgress}% funded</p>
            </div>
          )}

          {/* Members */}
          <div className="bg-card rounded-2xl border border-border p-5">
            <h3 className="text-sm font-semibold text-foreground mb-3">
              Members ({circle.memberCount})
            </h3>
            <div className="space-y-3">
              {(showAllMembers ? circle.members : circle.members.slice(0, 5)).map((member) => (
                <div key={member.id} className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center text-xs font-medium text-muted-foreground shrink-0">
                    {member.user.fullName?.charAt(0).toUpperCase() ?? '?'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/profile/${member.userId}`}
                      className="text-sm text-foreground truncate hover:text-primary hover:underline transition-colors block"
                    >
                      {member.user.fullName ?? 'Anonymous'}
                    </Link>
                  </div>
                  {member.role !== 'member' && (
                    <span className="text-[10px] font-medium text-primary capitalize px-1.5 py-0.5 rounded bg-primary/10 shrink-0">
                      {member.role}
                    </span>
                  )}
                </div>
              ))}
              {circle.members.length > 5 && !showAllMembers && (
                <button 
                  type="button"
                  onClick={() => setShowAllMembers(true)}
                  className="text-xs text-primary hover:underline w-full text-left pt-2 font-medium"
                >
                  Show all {circle.members.length} members
                </button>
              )}
              {showAllMembers && circle.members.length > 5 && (
                <button 
                  type="button"
                  onClick={() => setShowAllMembers(false)}
                  className="text-xs text-muted-foreground hover:underline w-full text-left pt-2"
                >
                  Show less
                </button>
              )}
            </div>
          </div>

          {/* Creator */}
          <div className="bg-card rounded-2xl border border-border p-5">
            <h3 className="text-sm font-semibold text-foreground mb-3">Created by</h3>
            <Link href={`/profile/${circle.creatorId}`} className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium text-primary shrink-0">
                {circle.creator.fullName.charAt(0).toUpperCase()}
              </div>
              <p className="text-sm text-foreground group-hover:text-primary group-hover:underline transition-colors">
                {circle.creator.fullName}
              </p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
