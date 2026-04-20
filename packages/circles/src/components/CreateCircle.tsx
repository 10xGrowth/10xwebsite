'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@platform/auth';
import { useAppConfig } from '@platform/config';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '@platform/ui/components/button';
import { supabase } from '@platform/auth';
import { createCircleAction } from '../actions/circle-actions';
import { createMilestoneAction } from '../actions/milestone-actions';
import { getAvailableCircleCategories } from '../lib/categories';
import { cn } from '@platform/ui';
import { Loader2, Plus, X, Sparkles, GripVertical, RefreshCw } from 'lucide-react';
import { Reorder } from 'framer-motion';
import { circleUrl } from '@platform/ui';
import { LocationPicker } from './LocationPicker';
import type { LocationPickerOption } from '../hooks/use-location-search';

interface MilestoneInput {
  id: string;
  title: string;
  description: string;
}

interface AiDraft {
  title: string;
  description: string;
  category: string;
  milestones: { title: string; description: string }[];
  suggestedTargetMembers: number;
}

interface InitialCircleData {
  title?: string;
  description?: string;
  category?: string;
  imageUrl?: string;
  milestones?: { title: string; description: string }[];
  startDate?: string;
  endDate?: string;
  parentCircleId?: string;
  parentCircleTitle?: string;
}

export function CreateCircle({ initialData }: { initialData?: InitialCircleData }) {
  const { user } = useAuth();
  const appConfig = useAppConfig();
  const { slug } = appConfig;
  const categories = getAvailableCircleCategories(appConfig);
  const router = useRouter();
  const queryClient = useQueryClient();

  const [selectedLocation, setSelectedLocation] = useState<LocationPickerOption | null>(null);

  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [category, setCategory] = useState(initialData?.category || '');
  const [targetMembers, setTargetMembers] = useState('');
  const [imageUrl, setImageUrl] = useState(initialData?.imageUrl || '');
  const [milestones, setMilestones] = useState<MilestoneInput[]>(
    initialData?.milestones?.length 
      ? initialData.milestones.map(m => ({ id: Math.random().toString(36).slice(2, 9), ...m }))
      : [{ id: Math.random().toString(36).slice(2, 9), title: '', description: '' }]
  );

  const [startDate, setStartDate] = useState(initialData?.startDate || '');
  const [endDate, setEndDate] = useState(initialData?.endDate || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // AI Draft state
  const [aiPrompt, setAiPrompt] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleAiDraft = async () => {
    if (!aiPrompt.trim()) return;
    setIsAiLoading(true);
    setError('');

    try {
      const res = await fetch('/api/circles/ai-draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt }),
      });

      if (!res.ok) throw new Error('AI draft failed');

      const draft: AiDraft = await res.json();
      setTitle(draft.title);
      setDescription(draft.description);
      setCategory(draft.category);
      setTargetMembers(String(draft.suggestedTargetMembers || ''));
      if (draft.milestones?.length) {
        setMilestones(draft.milestones.map((m) => ({ 
          id: Math.random().toString(36).slice(2, 9),
          title: m.title, 
          description: m.description || '' 
        })));
      }
    } catch {
      setError('Could not generate draft. Please fill in manually.');
    } finally {
      setIsAiLoading(false);
    }
  };

  const addMilestone = () => {
    setMilestones([...milestones, { id: Math.random().toString(36).slice(2, 9), title: '', description: '' }]);
  };

  const removeMilestone = (idx: number) => {
    setMilestones(milestones.filter((_, i) => i !== idx));
  };

  const updateMilestone = (idx: number, field: keyof MilestoneInput, value: string) => {
    setMilestones(milestones.map((m, i) => (i === idx ? { ...m, [field]: value } : m)));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { router.push('/login'); return; }
    if (!title.trim() || !description.trim() || !category) {
      setError('Title, description, and category are required.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      // Resolve appId
      const { data: appData } = await supabase
        .from('apps')
        .select('id')
        .eq('slug', slug)
        .single();

      if (!appData) throw new Error('App not found');

      // Look up primaryCategoryId from the DB taxonomy
      let primaryCategoryId: string | null = null;
      if (category) {
        const { data: catData } = await supabase
          .from('categories')
          .select('id')
          .eq('slug', category)
          .single();
        primaryCategoryId = catData?.id ?? null;
      }

      // Build location string from picker selection
      const locationStr = selectedLocation
        ? [selectedLocation.name, selectedLocation.parentName].filter(Boolean).join(', ')
        : null;
      const cityTypes = ['city', 'town', 'ward', 'locality', 'district', 'subdistrict'];
      const cityName = selectedLocation && cityTypes.includes(selectedLocation.type)
        ? selectedLocation.name
        : null;
      const stateName = selectedLocation?.type === 'state'
        ? selectedLocation.name
        : selectedLocation?.parentName ?? null;

      const result = await createCircleAction({
        appId: appData.id,
        creatorId: user.id,
        title: title.trim(),
        description: description.trim(),
        category,
        status: 'active',
        location: locationStr,
        state: stateName,
        city: cityName,
        targetMembers: targetMembers ? parseInt(targetMembers) : null,
        imageUrl: imageUrl.trim() || null,
        primaryCategoryId,
        primaryLocationId: selectedLocation?.id ?? null,
        startDate: startDate ? new Date(startDate) : null,
        endDate: endDate ? new Date(endDate) : null,
        parentCircleId: initialData?.parentCircleId ?? null,
      });

      if (!result.success || !result.data) {
        setError(result.error ?? 'Failed to create circle');
        return;
      }

      // Create milestones
      const validMilestones = milestones.filter((m) => m.title.trim());
      for (let i = 0; i < validMilestones.length; i++) {
        await createMilestoneAction({
          circleId: result.data.id,
          title: validMilestones[i].title.trim(),
          description: validMilestones[i].description.trim() || null,
          status: 'pending',
          sortOrder: i + 1,
        });
      }

      queryClient.invalidateQueries({ queryKey: ['circles'] });
      router.push(circleUrl({ id: result.data.id, slug: result.data.slug, publicId: result.data.publicId }));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* AI Co-Creator */}
      <div className="bg-card rounded-2xl border border-border p-6 mb-8">
        <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-3">
          <Sparkles className="h-4 w-4 text-primary" />
          Describe your idea
        </h3>
        <p className="text-xs text-muted-foreground mb-3">
          Tell us what you want to achieve and AI will help structure your Circle.
        </p>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="e.g. I want to organize weekly beach cleanups in Pondicherry for 50 people"
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          <Button onClick={handleAiDraft} disabled={isAiLoading || !aiPrompt.trim()} size="sm" className="gap-1.5">
            {isAiLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            Draft
          </Button>
        </div>
      </div>

      {/* Renew banner */}
      {initialData?.parentCircleId && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-primary/5 border border-primary/20 mb-2">
          <RefreshCw className="h-4 w-4 text-primary shrink-0" />
          <div>
            <p className="text-sm font-medium text-foreground">Starting next cycle</p>
            {initialData.parentCircleTitle && (
              <p className="text-xs text-muted-foreground">Continuing from: {initialData.parentCircleTitle}</p>
            )}
          </div>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="p-3 rounded-xl bg-destructive/10 text-destructive text-sm">{error}</div>
        )}

        <div>
          <label className="text-sm font-medium text-foreground block mb-1.5">Title *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Name your Circle"
            className="w-full px-4 py-2.5 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            required
          />
        </div>

        <div>
          <label className="text-sm font-medium text-foreground block mb-1.5">Description *</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What is this Circle about? What will members do?"
            rows={4}
            className="w-full px-4 py-2.5 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
            required
          />
        </div>

        <div>
          <label className="text-sm font-medium text-foreground block mb-1.5">Category *</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {categories.map((cat) => {
              const CatIcon = cat.icon;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setCategory(cat.value)}
                  className={cn(
                    'flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm transition-colors text-left',
                    category === cat.value
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-border bg-card text-muted-foreground hover:border-primary/30',
                  )}
                >
                  <CatIcon className="h-4 w-4 flex-shrink-0" />
                  <span className="text-xs font-medium">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-foreground block mb-1.5">Cover Image URL</label>
          <input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://example.com/image.jpg"
            className="w-full px-4 py-2.5 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          <p className="text-xs text-muted-foreground mt-1.5">
            Recommended: 800×450px (16:9 ratio), JPEG or WebP, under 2MB. Displayed as the circle card header.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground block mb-1.5">Location</label>
            <LocationPicker value={selectedLocation} onSelect={setSelectedLocation} />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground block mb-1.5">Target Members</label>
            <input
              type="number"
              value={targetMembers}
              onChange={(e) => setTargetMembers(e.target.value)}
              placeholder="e.g. 50"
              min={1}
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        {/* Cycle dates */}
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground block mb-1.5">
              Cycle Start Date <span className="text-muted-foreground font-normal">(optional)</span>
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground block mb-1.5">
              Cycle End Date <span className="text-muted-foreground font-normal">(optional)</span>
            </label>
            <input
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <p className="text-xs text-muted-foreground mt-1.5">
              Most circles run 1–12 months. Leave blank for open-ended circles.
            </p>
          </div>
        </div>

        {/* Milestones */}
        <div>
          <label className="text-sm font-medium text-foreground block mb-3">Milestones</label>
          <Reorder.Group axis="y" values={milestones} onReorder={setMilestones} className="space-y-3">
            {milestones.map((m, idx) => (
              <Reorder.Item 
                key={m.id} 
                value={m}
                className="flex gap-2 items-start bg-card p-1 rounded-xl"
              >
                <div className="mt-2.5 cursor-grab active:cursor-grabbing text-muted-foreground/40 hover:text-muted-foreground transition-colors">
                  <GripVertical className="h-4 w-4" />
                </div>
                <div className="flex-1 space-y-2">
                  <input
                    type="text"
                    value={m.title}
                    onChange={(e) => updateMilestone(idx, 'title', e.target.value)}
                    placeholder={`Milestone ${idx + 1} title`}
                    className="w-full px-4 py-2 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  <input
                    type="text"
                    value={m.description}
                    onChange={(e) => updateMilestone(idx, 'description', e.target.value)}
                    placeholder="Brief description (optional)"
                    className="w-full px-4 py-2 rounded-xl border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                {milestones.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeMilestone(idx)}
                    className="p-2 mt-0.5 text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </Reorder.Item>
            ))}
          </Reorder.Group>
          <button
            type="button"
            onClick={addMilestone}
            className="mt-3 text-xs text-primary hover:text-primary/80 flex items-center gap-1"
          >
            <Plus className="h-3.5 w-3.5" />
            Add milestone
          </button>
        </div>

        <Button type="submit" disabled={isSubmitting} className="w-full gap-2">
          {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
          Create Circle
        </Button>
      </form>
    </div>
  );
}
