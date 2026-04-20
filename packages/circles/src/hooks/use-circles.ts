'use client';

import { useQuery } from '@tanstack/react-query';
import { supabase } from '@platform/auth';
import { useAppConfig } from '@platform/config';

export interface CircleFilter {
  category?: string;
  status?: string;
  state?: string;
  city?: string;
  limit?: number;
}

export function useCircles(filter: CircleFilter = {}) {
  const { slug } = useAppConfig();

  return useQuery({
    queryKey: ['circles', slug, filter],
    queryFn: async () => {
      const { data: appData } = await supabase
        .from('apps')
        .select('id')
        .eq('slug', slug)
        .single();

      if (!appData) return [];

      let query = supabase
        .from('circles')
        .select(`
          *,
          creator:global_profiles!creator_id (full_name, avatar_url),
          memberships:circle_memberships (id, user_id, role),
          milestones:circle_milestones (id, title, status, sort_order),
          funds:circle_funds (id, target_amount, raised_amount, currency, is_active)
        `)
        .eq('app_id', appData.id)
        .eq('status', filter.status ?? 'active')
        .order('created_at', { ascending: false });

      if (filter.category) {
        query = query.eq('category', filter.category);
      }

      if (filter.state) {
        query = query.ilike('state', `%${filter.state}%`);
      }

      if (filter.city) {
        query = query.ilike('city', `%${filter.city}%`);
      }

      if (filter.limit) {
        query = query.limit(filter.limit);
      }

      const { data, error } = await query;

      if (error) {
        console.error('Error fetching circles:', error);
        return [];
      }

      return (data ?? []).map(mapCircle);
    },
  });
}

export function mapCircle(row: any) {
  return {
    id: row.id,
    slug: (row.slug as string | null) ?? null,
    publicId: (row.public_id as string | null) ?? null,
    title: row.title,
    description: row.description,
    category: row.category,
    status: row.status,
    location: row.location,
    state: row.state,
    city: row.city,
    targetMembers: row.target_members,
    imageUrl: row.image_url,
    metadata: row.metadata ?? {},
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    appId: row.app_id,
    creatorId: row.creator_id,
    creator: {
      fullName: row.creator?.full_name ?? 'Anonymous',
      avatarUrl: row.creator?.avatar_url ?? null,
    },
    memberCount: row.memberships?.length ?? 0,
    milestones: (row.milestones ?? [])
      .sort((a: any, b: any) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
      .map((m: any) => ({
        id: m.id,
        title: m.title,
        status: m.status,
        sortOrder: m.sort_order,
      })),
    completedMilestones: (row.milestones ?? []).filter((m: any) => m.status === 'completed').length,
    totalMilestones: row.milestones?.length ?? 0,
    fund: row.funds?.[0]
      ? {
          targetAmount: row.funds[0].target_amount,
          raisedAmount: row.funds[0].raised_amount,
          currency: row.funds[0].currency,
          isActive: row.funds[0].is_active,
        }
      : null,
  };
}

export type MappedCircle = ReturnType<typeof mapCircle>;
