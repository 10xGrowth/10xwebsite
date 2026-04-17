'use client';

import { useQuery } from '@tanstack/react-query';
import { supabase, useAuth } from '@platform/auth';
import { useAppConfig } from '@platform/config';
import { mapInterview, type MappedInterview } from './use-interview';

export function useMyInterview() {
  const { user } = useAuth();
  const { slug } = useAppConfig();

  return useQuery({
    queryKey: ['my-interview', user?.id, slug],
    enabled: !!user?.id,
    queryFn: async (): Promise<MappedInterview | null> => {
      if (!user?.id) return null;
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
        .eq('user_id', user.id)
        .maybeSingle();

      if (error) {
        console.error('Error fetching my interview:', error);
        return null;
      }
      return data ? mapInterview(data) : null;
    },
  });
}
