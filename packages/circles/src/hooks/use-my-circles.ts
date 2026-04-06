'use client';

import { useQuery } from '@tanstack/react-query';
import { supabase, useAuth } from '@platform/auth';
import { useAppConfig } from '@platform/config';
import { mapCircle, type MappedCircle } from './use-circles';

export interface MyCircle extends MappedCircle {
  myRole: string;
}

export function useMyCircles() {
  const { user } = useAuth();
  const { slug } = useAppConfig();

  return useQuery<MyCircle[]>({
    queryKey: ['my-circles', slug, user?.id],
    enabled: !!user,
    queryFn: async () => {
      if (!user) return [];

      const { data: appData } = await supabase
        .from('apps')
        .select('id')
        .eq('slug', slug)
        .single();

      if (!appData) return [];

      // Get circle IDs where user is a member
      const { data: memberships } = await supabase
        .from('circle_memberships')
        .select('circle_id, role')
        .eq('user_id', user.id);

      if (!memberships || memberships.length === 0) return [];

      const circleIds = memberships.map((m: any) => m.circle_id);
      const roleMap = Object.fromEntries(memberships.map((m: any) => [m.circle_id, m.role]));

      const { data, error } = await supabase
        .from('circles')
        .select(`
          *,
          creator:global_profiles!creator_id (full_name, avatar_url),
          memberships:circle_memberships (id, user_id, role),
          milestones:circle_milestones (id, title, status, sort_order),
          funds:circle_funds (id, target_amount, raised_amount, currency, is_active)
        `)
        .in('id', circleIds)
        .eq('app_id', appData.id)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching my circles:', error);
        return [];
      }

      return (data ?? []).map((row: any) => ({
        ...mapCircle(row),
        myRole: roleMap[row.id] ?? 'member',
      }));
    },
  });
}
