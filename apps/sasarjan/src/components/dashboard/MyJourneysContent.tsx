'use client';

import { useState } from 'react';
import { useMyJourneys } from '@platform/community';
import { getPostTypeConfig } from '@platform/community';
import { updateJourneyStageAction } from '@platform/community/server';
import { useToast, useQueryClient } from '@platform/ui';
import { formatDistanceToNow } from 'date-fns';
import { Route, Users, ThumbsUp, MessageSquare, ExternalLink } from 'lucide-react';
import { Button } from '@platform/ui/components/button';
import { Badge } from '@platform/ui/components/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@platform/ui/components/select';
import Link from 'next/link';

const STAGES = [
  { value: 'all', label: 'All' },
  { value: 'draft', label: 'Draft' },
  { value: 'active', label: 'Active' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'archived', label: 'Archived' },
];

const STAGE_COLORS: Record<string, string> = {
  draft: 'bg-gray-500/10 text-gray-600',
  active: 'bg-blue-500/10 text-blue-600',
  in_progress: 'bg-yellow-500/10 text-yellow-600',
  completed: 'bg-green-500/10 text-green-600',
  archived: 'bg-muted text-muted-foreground',
};

export function MyJourneysContent() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [stageFilter, setStageFilter] = useState('all');

  const { data: journeys, isLoading } = useMyJourneys(stageFilter === 'all' ? undefined : stageFilter);

  const handleStageChange = async (journeyId: string, newStage: string) => {
    const result = await updateJourneyStageAction(journeyId, newStage);
    if (result.success) {
      queryClient.invalidateQueries({ queryKey: ['my-journeys'] });
      toast({ title: `Stage updated` });
    } else {
      toast({ title: 'Error', description: result.error, variant: 'destructive' });
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Route className="h-6 w-6" />
          My Journeys
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {journeys?.length ?? 0} journey{(journeys?.length ?? 0) !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Stage filter */}
      <div className="flex flex-wrap gap-2">
        {STAGES.map((s) => (
          <button
            key={s.value}
            onClick={() => setStageFilter(s.value)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${
              stageFilter === s.value
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-muted text-muted-foreground border-border hover:bg-muted/80'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary" />
        </div>
      )}

      {/* Empty state */}
      {!isLoading && (!journeys || journeys.length === 0) && (
        <div className="text-center py-16 rounded-2xl border border-dashed border-border">
          <Route className="h-8 w-8 mx-auto text-muted-foreground mb-3" />
          <p className="text-muted-foreground text-sm mb-4">
            No journeys yet. Convert a post into a journey from your My Posts page.
          </p>
          <Link href="/dashboard/my-posts">
            <Button variant="outline" size="sm">Go to My Posts</Button>
          </Link>
        </div>
      )}

      {/* Journey cards */}
      <div className="space-y-3">
        {(journeys ?? []).map((journey: any) => {
          const config = getPostTypeConfig(journey.postType);
          return (
            <div
              key={journey.postId}
              className="rounded-2xl border border-border bg-card p-4 flex gap-4"
            >
              {/* Type icon */}
              <div className={`flex-shrink-0 p-2.5 rounded-xl h-fit ${config.bgColor} ${config.color}`}>
                <config.icon className="h-4 w-4" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="outline" className={`text-[10px] capitalize ${config.bgColor} ${config.color} border-current/20`}>
                        {config.label}
                      </Badge>
                      <Badge variant="outline" className={`text-[10px] capitalize ${STAGE_COLORS[journey.stage] ?? ''}`}>
                        {journey.stage.replace('_', ' ')}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {journey.updatedAt ? `Updated ${formatDistanceToNow(new Date(journey.updatedAt), { addSuffix: true })}` : ''}
                      </span>
                    </div>
                    {journey.title && (
                      <Link href={`/community/${journey.postId}`} className="hover:underline">
                        <p className="text-sm font-semibold text-foreground mt-1 truncate">{journey.title}</p>
                      </Link>
                    )}
                    <p className="text-sm text-muted-foreground line-clamp-1 mt-0.5">{journey.description}</p>
                  </div>

                  {/* Stage change */}
                  {journey.journeyId && (
                    <Select
                      value={journey.stage}
                      onValueChange={(v) => handleStageChange(journey.journeyId, v)}
                    >
                      <SelectTrigger className="w-[130px] h-8 text-xs flex-shrink-0">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {STAGES.filter((s) => s.value !== 'all').map((s) => (
                          <SelectItem key={s.value} value={s.value} className="text-xs">
                            {s.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 mt-2">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Users className="h-3 w-3" /> {journey.responsesCount} responses
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <ThumbsUp className="h-3 w-3" /> {journey.likesCount}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MessageSquare className="h-3 w-3" /> {journey.commentsCount}
                  </span>
                  <Link href={`/community/${journey.postId}`} className="flex items-center gap-1 text-xs text-primary hover:underline ml-auto">
                    <ExternalLink className="h-3 w-3" /> View details
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
