'use client';

import { useQuery } from '@tanstack/react-query';
import { supabase } from '@platform/auth';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
// Matches slug-publicId compound: any string ending with a hyphen + 8 base62 chars
const PUBID_SUFFIX_RE = /^.+-([0-9a-zA-Z]{8})$/;

export function useCircleDetail(idOrSlug: string | null) {
  return useQuery({
    queryKey: ['circle', idOrSlug],
    enabled: !!idOrSlug,
    queryFn: async () => {
      if (!idOrSlug) return null;

      const isUUID = UUID_RE.test(idOrSlug);
      const pubIdMatch = !isUUID ? PUBID_SUFFIX_RE.exec(idOrSlug) : null;
      const column = isUUID ? 'id' : pubIdMatch ? 'public_id' : 'slug';
      const value = pubIdMatch ? pubIdMatch[1] : idOrSlug;

      const { data, error } = await supabase
        .from('circles')
        .select(`
          *,
          creator:global_profiles (id, full_name, avatar_url),
          memberships:circle_memberships (
            id, user_id, role, joined_at,
            user:global_profiles (full_name, avatar_url)
          ),
          milestones:circle_milestones (id, title, description, target_date, status, sort_order, created_at),
          funds:circle_funds (id, target_amount, raised_amount, currency, is_active)
        `)
        .eq(column, value)
        .single();

      if (error) {
        console.error('Error fetching circle detail:', error);
        return null;
      }

      if (!data) return null;

      return {
        id: data.id,
        slug: (data.slug as string | null) ?? null,
        publicId: (data.public_id as string | null) ?? null,
        title: data.title,
        description: data.description,
        category: data.category,
        status: data.status,
        location: data.location,
        state: data.state,
        city: data.city,
        targetMembers: data.target_members,
        imageUrl: data.image_url,
        metadata: data.metadata ?? {},
        startDate: (data.start_date as string | null) ?? null,
        endDate: (data.end_date as string | null) ?? null,
        parentCircleId: (data.parent_circle_id as string | null) ?? null,
        createdAt: data.created_at,
        updatedAt: data.updated_at,
        appId: data.app_id,
        creatorId: data.creator_id,
        creator: {
          id: data.creator?.id,
          fullName: data.creator?.full_name ?? 'Anonymous',
          avatarUrl: data.creator?.avatar_url ?? null,
        },
        members: (data.memberships ?? []).map((m: any) => ({
          id: m.id,
          userId: m.user_id,
          role: m.role,
          joinedAt: m.joined_at,
          user: {
            fullName: m.user?.full_name ?? 'Anonymous',
            avatarUrl: m.user?.avatar_url ?? null,
          },
        })),
        memberCount: data.memberships?.length ?? 0,
        milestones: (data.milestones ?? [])
          .sort((a: any, b: any) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
          .map((m: any) => ({
            id: m.id,
            title: m.title,
            description: m.description,
            targetDate: m.target_date,
            status: m.status,
            sortOrder: m.sort_order,
            createdAt: m.created_at,
          })),
        fund: data.funds?.[0]
          ? {
              id: data.funds[0].id,
              targetAmount: data.funds[0].target_amount,
              raisedAmount: data.funds[0].raised_amount,
              currency: data.funds[0].currency,
              isActive: data.funds[0].is_active,
            }
          : null,
      };
    },
  });
}

