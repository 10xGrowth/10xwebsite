'use client';

import React, { useState } from 'react';
import { Badge } from '@platform/ui/components/badge';
import { Button } from '@platform/ui/components/button';
import { Input } from '@platform/ui/components/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@platform/ui/components/select';
import { useToast } from '@platform/ui';
import { useQueryClient } from '@tanstack/react-query';
import { formatDistanceToNow } from 'date-fns';
import { Route, Plus } from 'lucide-react';
import { useJourneyDetail } from '../hooks/use-journeys';
import { updateJourneyStageAction, addJourneyUpdateAction } from '../actions/journey-actions';

const STAGES = ['draft', 'active', 'in_progress', 'completed', 'archived'] as const;

const STAGE_COLORS: Record<string, string> = {
  draft: 'bg-gray-500/10 text-gray-600',
  active: 'bg-blue-500/10 text-blue-600',
  in_progress: 'bg-yellow-500/10 text-yellow-600',
  completed: 'bg-green-500/10 text-green-600',
  archived: 'bg-muted text-muted-foreground',
};

const STAGE_LABELS: Record<string, string> = {
  draft: 'Draft',
  active: 'Active',
  in_progress: 'In Progress',
  completed: 'Completed',
  archived: 'Archived',
};

interface JourneyTimelineProps {
  postId: string;
  isOwner: boolean;
}

export function JourneyTimeline({ postId, isOwner }: JourneyTimelineProps) {
  const { data: journey, isLoading } = useJourneyDetail(postId);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [newNote, setNewNote] = useState('');
  const [addingNote, setAddingNote] = useState(false);

  if (isLoading) {
    return <div className="py-4 text-center text-sm text-muted-foreground">Loading journey...</div>;
  }

  if (!journey) return null;

  const handleStageChange = async (newStage: string) => {
    const result = await updateJourneyStageAction(journey.id, newStage);
    if (result.success) {
      queryClient.invalidateQueries({ queryKey: ['journey-detail', postId] });
      queryClient.invalidateQueries({ queryKey: ['my-journeys'] });
      toast({ title: `Stage updated to ${STAGE_LABELS[newStage]}` });
    } else {
      toast({ title: 'Error', description: result.error, variant: 'destructive' });
    }
  };

  const handleAddNote = async () => {
    if (!newNote.trim()) return;
    setAddingNote(true);
    const result = await addJourneyUpdateAction(journey.id, newNote.trim());
    if (result.success) {
      queryClient.invalidateQueries({ queryKey: ['journey-detail', postId] });
      setNewNote('');
      toast({ title: 'Note added' });
    } else {
      toast({ title: 'Error', description: result.error, variant: 'destructive' });
    }
    setAddingNote(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Route className="h-4 w-4 text-muted-foreground" />
          <h3 className="text-sm font-semibold">Journey</h3>
          <Badge variant="outline" className={`text-[10px] capitalize ${STAGE_COLORS[journey.stage] ?? ''}`}>
            {STAGE_LABELS[journey.stage] ?? journey.stage}
          </Badge>
        </div>

        {isOwner && (
          <Select value={journey.stage} onValueChange={handleStageChange}>
            <SelectTrigger className="w-[140px] h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STAGES.map((s) => (
                <SelectItem key={s} value={s} className="text-xs">
                  {STAGE_LABELS[s]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>

      {/* Timeline */}
      <div className="relative pl-6 space-y-3">
        <div className="absolute left-2 top-1 bottom-1 w-px bg-border" />

        {(journey.updates ?? []).map((update: any, i: number) => (
          <div key={update.id ?? i} className="relative">
            <div className={`absolute -left-4 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background ${
              i === (journey.updates?.length ?? 0) - 1 ? 'bg-primary' : 'bg-muted-foreground/30'
            }`} />
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className={`text-[9px] capitalize ${STAGE_COLORS[update.stage] ?? ''}`}>
                  {STAGE_LABELS[update.stage] ?? update.stage}
                </Badge>
                <span className="text-[10px] text-muted-foreground">
                  {update.created_at
                    ? formatDistanceToNow(new Date(update.created_at), { addSuffix: true })
                    : ''}
                </span>
              </div>
              <p className="text-xs text-foreground/80">{update.note}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Add note */}
      {isOwner && (
        <div className="flex gap-2">
          <Input
            placeholder="Add a note..."
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            className="text-sm h-8"
            onKeyDown={(e) => { if (e.key === 'Enter') handleAddNote(); }}
          />
          <Button
            size="sm"
            variant="outline"
            onClick={handleAddNote}
            disabled={addingNote || !newNote.trim()}
            className="h-8"
          >
            <Plus className="h-3.5 w-3.5" />
          </Button>
        </div>
      )}
    </div>
  );
}
