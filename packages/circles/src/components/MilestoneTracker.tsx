'use client';

import { CheckCircle2, Circle, Clock } from 'lucide-react';
import { cn } from '@platform/ui';

interface Milestone {
  id: string;
  title: string;
  description?: string | null;
  targetDate?: string | null;
  status: string;
  sortOrder: number;
}

interface MilestoneTrackerProps {
  milestones: Milestone[];
}

const STATUS_CONFIG = {
  completed: {
    icon: CheckCircle2,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-500/10',
    lineColor: 'bg-emerald-500',
    label: 'Completed',
  },
  in_progress: {
    icon: Clock,
    color: 'text-blue-600',
    bgColor: 'bg-blue-500/10',
    lineColor: 'bg-blue-500',
    label: 'In Progress',
  },
  pending: {
    icon: Circle,
    color: 'text-muted-foreground',
    bgColor: 'bg-muted',
    lineColor: 'bg-muted',
    label: 'Pending',
  },
};

export function MilestoneTracker({ milestones }: MilestoneTrackerProps) {
  if (milestones.length === 0) return null;

  return (
    <div className="space-y-0">
      {milestones.map((milestone, idx) => {
        const config = STATUS_CONFIG[milestone.status as keyof typeof STATUS_CONFIG] ?? STATUS_CONFIG.pending;
        const Icon = config.icon;
        const isLast = idx === milestones.length - 1;

        return (
          <div key={milestone.id} className="flex gap-3">
            {/* Timeline */}
            <div className="flex flex-col items-center">
              <div className={cn('p-1.5 rounded-full', config.bgColor)}>
                <Icon className={cn('h-4 w-4', config.color)} />
              </div>
              {!isLast && (
                <div className={cn('w-0.5 flex-1 min-h-[24px]', config.lineColor)} />
              )}
            </div>

            {/* Content */}
            <div className={cn('pb-4', isLast && 'pb-0')}>
              <p className={cn('text-sm font-medium', config.color)}>
                {milestone.title}
              </p>
              {milestone.description && (
                <p className="text-xs text-muted-foreground mt-0.5">
                  {milestone.description}
                </p>
              )}
              <span className={cn('text-xs', config.color)}>{config.label}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
