'use client';

import { useQuery } from '@tanstack/react-query';
import { supabase } from '@platform/auth';

export interface MemberProfile {
  id: string;
  fullName: string;
  avatarUrl: string | null;
  email: string | null;
}

export interface MemberCircle {
  id: string;
  slug: string | null;
  title: string;
  description: string | null;
  category: string;
  status: string;
  location: string | null;
  memberCount: number;
  role: string;
}

export interface MemberCirclesData {
  profile: MemberProfile | null;
  leading: MemberCircle[];
  supporting: MemberCircle[];
  following: MemberCircle[];
}

export function useMemberCircles(userId: string | null) {
  return useQuery<MemberCirclesData>({
    queryKey: ['member-circles', userId],
    enabled: !!userId,
    queryFn: async () => {
      if (!userId) return { profile: null, leading: [], supporting: [], following: [] };

      // Fetch profile
      const { data: profileData } = await supabase
        .from('global_profiles')
        .select('id, full_name, avatar_url, email')
        .eq('id', userId)
        .single();

      const profile: MemberProfile | null = profileData
        ? {
            id: profileData.id,
            fullName: profileData.full_name ?? 'Anonymous',
            avatarUrl: profileData.avatar_url ?? null,
            email: profileData.email ?? null,
          }
        : null;

      // Fetch circle memberships
      const { data: memberships } = await supabase
        .from('circle_memberships')
        .select(`
          role,
          circles (id, slug, title, description, category, status, location,
            circle_memberships(count))
        `)
        .eq('user_id', userId);

      const leading: MemberCircle[] = [];
      const supporting: MemberCircle[] = [];

      for (const m of memberships ?? []) {
        const c = m.circles as any;
        if (!c) continue;
        const membershipsRaw = c.circle_memberships as Array<{ count: number }> | { count: number } | null;
        let memberCount = 0;
        if (Array.isArray(membershipsRaw)) {
          memberCount = membershipsRaw[0]?.count ?? 0;
        } else if (membershipsRaw) {
          memberCount = (membershipsRaw as { count: number }).count ?? 0;
        }
        const circle: MemberCircle = {
          id: c.id,
          slug: c.slug ?? null,
          title: c.title,
          description: c.description ?? null,
          category: c.category,
          status: c.status,
          location: c.location ?? null,
          memberCount,
          role: m.role,
        };
        if (m.role === 'creator' || m.role === 'admin') {
          leading.push(circle);
        } else {
          supporting.push(circle);
        }
      }

      // Fetch followed circles
      const { data: followData } = await supabase
        .from('follows')
        .select('target_id')
        .eq('follower_id', userId)
        .eq('target_type', 'circle');

      const followedIds = (followData ?? []).map((f) => f.target_id);
      let following: MemberCircle[] = [];

      if (followedIds.length > 0) {
        const { data: followedCircles } = await supabase
          .from('circles')
          .select('id, slug, title, description, category, status, location, circle_memberships(count)')
          .in('id', followedIds);

        following = (followedCircles ?? []).map((c: any) => {
          const membershipsRaw = c.circle_memberships as Array<{ count: number }> | { count: number } | null;
          let memberCount = 0;
          if (Array.isArray(membershipsRaw)) memberCount = membershipsRaw[0]?.count ?? 0;
          else if (membershipsRaw) memberCount = (membershipsRaw as { count: number }).count ?? 0;
          return {
            id: c.id,
            slug: c.slug ?? null,
            title: c.title,
            description: c.description ?? null,
            category: c.category,
            status: c.status,
            location: c.location ?? null,
            memberCount,
            role: 'follower',
          };
        });
      }

      return { profile, leading, supporting, following };
    },
    staleTime: 1000 * 60 * 5,
  });
}
