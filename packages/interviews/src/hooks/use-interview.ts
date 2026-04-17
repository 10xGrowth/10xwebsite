'use client';

import { useQuery } from '@tanstack/react-query';
import { supabase } from '@platform/auth';

export interface InterviewEntryRow {
  id: string;
  section_id: string;
  title: string | null;
  body: string | null;
  kind: string;
  start_date: string | null;
  end_date: string | null;
  position: number;
  metadata: Record<string, unknown> | null;
}

export interface InterviewSectionRow {
  id: string;
  kind: string;
  title: string;
  description: string | null;
  position: number;
  entries: InterviewEntryRow[];
}

export interface InterviewMediaRow {
  id: string;
  entry_id: string | null;
  interview_id: string | null;
  kind: string;
  url: string;
  storage_path: string | null;
  thumbnail_url: string | null;
  duration_sec: number | null;
  position: number;
}

export interface InterviewLinkRow {
  id: string;
  entry_id: string | null;
  interview_id: string | null;
  url: string;
  label: string | null;
  icon_url: string | null;
  position: number;
}

export interface MappedInterview {
  id: string;
  userId: string;
  appId: string;
  handle: string;
  displayName: string;
  tagline: string | null;
  photoUrl: string | null;
  introVideoUrl: string | null;
  introVideoKind: string;
  locationText: string | null;
  focusAreas: string[];
  isFeatured: boolean;
  visibility: string;
  summary: string | null;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  sections: InterviewSectionRow[];
  media: InterviewMediaRow[];
  links: InterviewLinkRow[];
}

function mapInterview(row: any): MappedInterview {
  const sections: InterviewSectionRow[] = (row.sections ?? [])
    .map((s: any) => ({
      id: s.id,
      kind: s.kind,
      title: s.title,
      description: s.description,
      position: s.position,
      entries: (s.entries ?? [])
        .sort((a: any, b: any) => (a.position ?? 0) - (b.position ?? 0))
        .map((e: any) => ({
          id: e.id,
          section_id: e.section_id,
          title: e.title,
          body: e.body,
          kind: e.kind,
          start_date: e.start_date,
          end_date: e.end_date,
          position: e.position,
          metadata: e.metadata ?? {},
        })),
    }))
    .sort((a: InterviewSectionRow, b: InterviewSectionRow) => a.position - b.position);

  return {
    id: row.id,
    userId: row.user_id,
    appId: row.app_id,
    handle: row.handle,
    displayName: row.display_name,
    tagline: row.tagline,
    photoUrl: row.photo_url,
    introVideoUrl: row.intro_video_url,
    introVideoKind: row.intro_video_kind,
    locationText: row.location_text,
    focusAreas: (row.focus_areas ?? []) as string[],
    isFeatured: row.is_featured,
    visibility: row.visibility,
    summary: row.summary,
    publishedAt: row.published_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    sections,
    media: (row.media ?? []) as InterviewMediaRow[],
    links: ((row.links ?? []) as InterviewLinkRow[]).sort((a, b) => a.position - b.position),
  };
}

export function useInterviewByHandle(handle: string | undefined) {
  return useQuery({
    queryKey: ['interview', handle],
    enabled: !!handle,
    queryFn: async () => {
      if (!handle) return null;
      const { data, error } = await supabase
        .from('changemaker_interviews')
        .select(
          `
          *,
          sections:interview_sections (
            id, kind, title, description, position,
            entries:interview_entries (id, section_id, title, body, kind, start_date, end_date, position, metadata)
          ),
          media:interview_media (id, entry_id, interview_id, kind, url, storage_path, thumbnail_url, duration_sec, position),
          links:interview_links (id, entry_id, interview_id, url, label, icon_url, position)
        `,
        )
        .eq('handle', handle)
        .maybeSingle();

      if (error) {
        console.error('Error fetching interview:', error);
        return null;
      }
      return data ? mapInterview(data) : null;
    },
  });
}

export { mapInterview };
