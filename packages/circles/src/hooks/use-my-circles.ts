'use client';

import { useQuery } from '@tanstack/react-query';
import { supabase, useAuth } from '@platform/auth';
import { useAppConfig } from '@platform/config';

export function useMyCircles() {
  const { user } = useAuth();
  const { slug } = useAppConfig();

  return useQuery({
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
          memberships:circle_memberships (id),
          milestones:circle_milestones (id, status),
          funds:circle_funds (target_amount, raised_amount)
        `)
        .in('id', circleIds)
        .eq('app_id', appData.id)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching my circles:', error);
        return [];
      }

      return (data ?? []).map((row: any) => ({
        id: row.id,
        title: row.title,
        description: row.description,
        category: row.category,
        status: row.status,
        location: row.location,
        memberCount: row.memberships?.length ?? 0,
        myRole: roleMap[row.id] ?? 'member',
        completedMilestones: (row.milestones ?? []).filter((m: any) => m.status === 'completed').length,
        totalMilestones: row.milestones?.length ?? 0,
        fund: row.funds?.[0]
          ? { targetAmount: row.funds[0].target_amount, raisedAmount: row.funds[0].raised_amount }
          : null,
      }));
    },
  });
}
