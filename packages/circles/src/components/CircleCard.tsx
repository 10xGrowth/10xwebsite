'use client';

import Link from 'next/link';
import { Users, MapPin, Target } from 'lucide-react';
import { cn } from '@platform/ui';
import { getCategoryConfig } from '../lib/categories';
import type { MappedCircle } from '../hooks/use-circles';

interface CircleCardProps {
  circle: MappedCircle;
}

export function CircleCard({ circle }: CircleCardProps) {
  const category = getCategoryConfig(circle.category);
  const CategoryIcon = category.icon;
  const progress = circle.totalMilestones > 0
    ? Math.round((circle.completedMilestones / circle.totalMilestones) * 100)
    : 0;
  const fundProgress = circle.fund
    ? Math.round((circle.fund.raisedAmount / circle.fund.targetAmount) * 100)
    : null;

  return (
    <Link href={`/circles/${circle.slug ?? circle.id}`} className="block group">
      <div className="bg-card rounded-2xl border border-border p-5 hover:border-primary/30 hover:shadow-md transition-all duration-200">
        {/* Category + Status */}
        <div className="flex items-center justify-between mb-3">
          <span className={cn('inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full', category.bgColor, category.color)}>
            <CategoryIcon className="h-3.5 w-3.5" />
            {category.label}
          </span>
          <span className="text-xs text-muted-foreground capitalize">{circle.status}</span>
        </div>

        {/* Title */}
        <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1 mb-1.5">
          {circle.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {circle.description}
        </p>

        {/* Location */}
        {circle.location && (
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
            <MapPin className="h-3.5 w-3.5" />
            {circle.location}
          </div>
        )}

        {/* Milestone progress bar */}
        {circle.totalMilestones > 0 && (
          <div className="mb-3">
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
              <span className="flex items-center gap-1">
                <Target className="h-3 w-3" />
                Milestones
              </span>
              <span>{circle.completedMilestones}/{circle.totalMilestones}</span>
            </div>
            <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Fund progress */}
        {fundProgress !== null && circle.fund && (
          <div className="mb-3">
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
              <span>Funds raised</span>
              <span>{fundProgress}%</span>
            </div>
            <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all"
                style={{ width: `${Math.min(fundProgress, 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Footer: members + creator */}
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Users className="h-3.5 w-3.5" />
            <span>{circle.memberCount}{circle.targetMembers ? `/${circle.targetMembers}` : ''} members</span>
          </div>
          <span className="text-xs text-muted-foreground">
            by {circle.creator.fullName}
          </span>
        </div>
      </div>
    </Link>
  );
}
