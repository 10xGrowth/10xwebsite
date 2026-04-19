'use client';

import { useQuery } from '@tanstack/react-query';
import { supabase } from '@platform/auth';

// ---------------------------------------------------------------------------
// Featured Locations
// ---------------------------------------------------------------------------

export interface FeaturedLocation {
  id: string;
  name: string;
  nameHi: string | null;
  slug: string;
  tier: 'metro' | 'city' | 'town' | 'village';
}

const TIER_LABELS: Record<string, string> = {
  metro: 'Metro Cities',
  city: 'Cities',
  town: 'Towns',
  village: 'Villages',
};

export function useFeaturedLocations(): ReturnType<
  typeof useQuery<Record<string, FeaturedLocation[]>>
> {
  return useQuery<Record<string, FeaturedLocation[]>>({
    queryKey: ['featured-locations'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('locations')
        .select('id,name,name_hi,slug,tier')
        .eq('featured', true)
        .order('name');

      if (error) {
        console.error('Error fetching featured locations:', error);
        return {};
      }

      const grouped: Record<string, FeaturedLocation[]> = {};

      for (const row of data ?? []) {
        const label = TIER_LABELS[row.tier as string] ?? 'Other';
        if (!grouped[label]) grouped[label] = [];
        grouped[label].push({
          id: row.id,
          name: row.name,
          nameHi: row.name_hi ?? null,
          slug: row.slug,
          tier: row.tier as FeaturedLocation['tier'],
        });
      }

      return grouped;
    },
    staleTime: 1000 * 60 * 60, // 1 hour
  });
}

// ---------------------------------------------------------------------------
// Single Location by Slug
// ---------------------------------------------------------------------------

export interface LocalityLocation {
  id: string;
  name: string;
  nameHi: string | null;
  slug: string;
  tier: 'metro' | 'city' | 'town' | 'village';
}

export function useLocalityBySlug(slug: string) {
  return useQuery<LocalityLocation | null>({
    queryKey: ['locality-by-slug', slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('locations')
        .select('id,name,name_hi,slug,tier')
        .eq('slug', slug)
        .single();

      if (error) {
        console.error('Error fetching location by slug:', error);
        return null;
      }

      if (!data) return null;

      return {
        id: data.id,
        name: data.name,
        nameHi: data.name_hi ?? null,
        slug: data.slug,
        tier: data.tier as LocalityLocation['tier'],
      };
    },
    enabled: !!slug,
    staleTime: 1000 * 60 * 60,
  });
}

// ---------------------------------------------------------------------------
// Locality Problems
// ---------------------------------------------------------------------------

export interface LocalityProblem {
  id: string;
  title: string;
  description: string | null;
  problemStatus: string | null;
  createdAt: string;
  userId: string;
  categories: Array<{ slug: string; label: string }>;
}

export function useLocalityProblems(
  locationId: string | undefined,
  categories: string[],
  status: string[],
) {
  return useQuery<LocalityProblem[]>({
    queryKey: [
      'locality-problems',
      locationId,
      categories.join(','),
      status.join(','),
    ],
    queryFn: async () => {
      if (!locationId) return [];

      // Step 1: get post IDs for this location
      const { data: plData, error: plError } = await supabase
        .from('post_locations')
        .select('post_id')
        .eq('location_id', locationId);

      if (plError) {
        console.error('Error fetching post_locations:', plError);
        return [];
      }

      const postIds = plData?.map((r) => r.post_id) ?? [];
      if (postIds.length === 0) return [];

      // Step 2: query posts
      let q = supabase
        .from('posts')
        .select(
          'id,title,description,problem_status,created_at,user_id,post_categories(category_id,categories(slug,label))',
        )
        .in('id', postIds)
        .eq('post_type', 'problem')
        .eq('visibility', 'public')
        .order('created_at', { ascending: false });

      if (status.length > 0) {
        // treat null problem_status as 'open'
        const includeNull = status.includes('open');
        if (includeNull && status.length === 1) {
          q = q.or('problem_status.is.null,problem_status.eq.open');
        } else if (includeNull) {
          const nonOpen = status.filter((s) => s !== 'open');
          q = q.or(
            `problem_status.is.null,problem_status.eq.open,problem_status.in.(${nonOpen.join(',')})`,
          );
        } else {
          q = q.in('problem_status', status);
        }
      }

      const { data, error } = await q;

      if (error) {
        console.error('Error fetching locality problems:', error);
        return [];
      }

      const rows = (data ?? []) as unknown as Array<{
        id: string;
        title: string;
        description: string | null;
        problem_status: string | null;
        created_at: string;
        user_id: string;
        post_categories: Array<{
          category_id: string;
          categories: { slug: string; label: string } | null;
        }>;
      }>;

      // client-side category filter (Supabase nested .in filter on join is limited)
      const filtered =
        categories.length > 0
          ? rows.filter((row) =>
              row.post_categories.some(
                (pc) => pc.categories && categories.includes(pc.categories.slug),
              ),
            )
          : rows;

      return filtered.map((row) => ({
        id: row.id,
        title: row.title,
        description: row.description,
        problemStatus: row.problem_status,
        createdAt: row.created_at,
        userId: row.user_id,
        categories: row.post_categories
          .filter((pc) => pc.categories != null)
          .map((pc) => ({
            slug: pc.categories!.slug,
            label: pc.categories!.label,
          })),
      }));
    },
    enabled: !!locationId,
  });
}

// ---------------------------------------------------------------------------
// Locality Circles
// ---------------------------------------------------------------------------

export interface LocalityCircle {
  id: string;
  slug: string | null;
  title: string;
  description: string | null;
  category: string;
  status: string;
  location: string | null;
  city: string | null;
  state: string | null;
  memberCount: number;
  createdAt: string;
}

export function useLocalityCircles(
  locationId: string | undefined,
  circleStatus: string,
  categories: string[],
) {
  return useQuery<LocalityCircle[]>({
    queryKey: [
      'locality-circles',
      locationId,
      circleStatus,
      categories.join(','),
    ],
    queryFn: async () => {
      if (!locationId) return [];

      let q = supabase
        .from('circles')
        .select(
          'id,slug,title,description,category,status,location,city,state,created_at,circle_memberships(count)',
        )
        .eq('status', circleStatus)
        .eq('primary_location_id', locationId)
        .order('created_at', { ascending: false });

      if (categories.length > 0) {
        q = q.in('category', categories);
      }

      const { data, error } = await q;

      if (error) {
        console.error('Error fetching locality circles:', error);
        return [];
      }

      return (data ?? []).map((row) => {
        const membershipsRaw = row.circle_memberships as
          | Array<{ count: number }>
          | { count: number }
          | null;
        let memberCount = 0;
        if (Array.isArray(membershipsRaw)) {
          memberCount = membershipsRaw[0]?.count ?? 0;
        } else if (membershipsRaw) {
          memberCount = (membershipsRaw as { count: number }).count ?? 0;
        }

        return {
          id: row.id,
          slug: (row as any).slug ?? null,
          title: row.title,
          description: row.description ?? null,
          category: row.category,
          status: row.status,
          location: row.location ?? null,
          city: row.city ?? null,
          state: row.state ?? null,
          memberCount,
          createdAt: row.created_at,
        };
      });
    },
    enabled: !!locationId,
  });
}
