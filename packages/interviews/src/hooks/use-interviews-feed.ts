'use client';

import { useQuery } from '@tanstack/react-query';
import { supabase } from '@platform/auth';
import { useAppConfig } from '@platform/config';

export interface InterviewsFeedFilter {
  focusArea?: string;
  location?: string;
  limit?: number;
  includeDrafts?: boolean;
}

export interface FeedInterview {
  id: string;
  handle: string;
  displayName: string;
  tagline: string | null;
  photoUrl: string | null;
  locationText: string | null;
  focusAreas: string[];
  isFeatured: boolean;
  publishedAt: string | null;
  updatedAt: string;
}

export function useInterviewsFeed(filter: InterviewsFeedFilter = {}) {
  const { slug } = useAppConfig();

  return useQuery({
    queryKey: ['interviews-feed', slug, filter],
    queryFn: async (): Promise<FeedInterview[]> => {
      const { data: appData } = await supabase
        .from('apps')
        .select('id')
        .eq('slug', slug)
        .single();
      if (!appData) return [];

      let query = supabase
        .from('changemaker_interviews')
        .select(
          'id, handle, display_name, tagline, photo_url, location_text, focus_areas, is_featured, published_at, updated_at',
        )
        .eq('app_id', appData.id)
        .order('is_featured', { ascending: false })
        .order('published_at', { ascending: false, nullsFirst: false });

      if (!filter.includeDrafts) {
        query = query.eq('visibility', 'public');
      }
      if (filter.location) {
        query = query.ilike('location_text', `%${filter.location}%`);
      }
      if (filter.focusArea) {
        query = query.contains('focus_areas', [filter.focusArea]);
      }
      if (filter.limit) {
        query = query.limit(filter.limit);
      }

      const { data, error } = await query;
      if (error) {
        console.error('Error fetching interviews feed:', error);
        return [];
      }
      return (data ?? []).map((row: any) => ({
        id: row.id,
        handle: row.handle,
        displayName: row.display_name,
        tagline: row.tagline,
        photoUrl: row.photo_url,
        locationText: row.location_text,
        focusAreas: (row.focus_areas ?? []) as string[],
        isFeatured: row.is_featured,
        publishedAt: row.published_at,
        updatedAt: row.updated_at,
      }));
    },
  });
}
