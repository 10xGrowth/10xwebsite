'use client';

import Link from 'next/link';
import { useMyCircles } from '@platform/circles';
import { getCategoryConfig } from '@platform/circles';
import { cn } from '@platform/ui';
import { Users, Target, MapPin, Plus } from 'lucide-react';
import { Button } from '@platform/ui/components/button';

import { DashboardHeader } from '@/components/dashboard/DashboardHeader';

export function MyCirclesPage() {
  const { data: circles, isLoading } = useMyCircles();

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="p-6">
      <DashboardHeader 
        title="My Circles" 
        subtitle="Active Participation"
        description="View and manage the Circles you have joined or created."
      >
        <Link href="/circles/create">
          <Button size="sm" className="gap-1.5">
            <Plus className="h-4 w-4" />
            New Circle
          </Button>
        </Link>
      </DashboardHeader>

      <div className="space-y-6">
        {(!circles || circles.length === 0) && (
          <div className="text-center py-16 bg-card rounded-2xl border border-border">
            <p className="text-muted-foreground mb-3">You haven&apos;t joined any Circles yet.</p>
            <Link href="/circles">
              <Button variant="outline" size="sm">Browse Circles</Button>
            </Link>
          </div>
        )}

        {circles && circles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {circles.map((circle) => {
              const category = getCategoryConfig(circle.category);
              const CategoryIcon = category.icon;
              const progress = circle.totalMilestones > 0
                ? Math.round((circle.completedMilestones / circle.totalMilestones) * 100)
                : 0;

              return (
                <Link key={circle.id} href={`/circles/${circle.id}`} className="block group">
                  <div className="bg-card rounded-2xl border border-border p-5 hover:border-primary/30 transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <span className={cn('inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full', category.bgColor, category.color)}>
                        <CategoryIcon className="h-3.5 w-3.5" />
                        {category.label}
                      </span>
                      <span className="text-xs text-primary capitalize font-medium">{circle.myRole}</span>
                    </div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                      {circle.title}
                    </h3>
                    {circle.location && (
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mb-3">
                        <MapPin className="h-3 w-3" /> {circle.location}
                      </p>
                    )}
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {circle.memberCount}</span>
                      <span className="flex items-center gap-1"><Target className="h-3 w-3" /> {circle.completedMilestones}/{circle.totalMilestones}</span>
                      {progress > 0 && (
                        <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${progress}%` }} />
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
