'use client';

import { useQuery } from '@tanstack/react-query';
import { supabase } from '@platform/auth';

export interface LocationPickerOption {
  id: string;
  name: string;
  nameHi: string | null;
  code: string | null;
  type: string;
  slug: string | null;
  parentName: string | null;
}

export interface PincodeInfo {
  pincode: string;
  district: string;
  state: string;
  offices: string[];
}

export interface LocationSearchResult {
  results: LocationPickerOption[];
  pincodeInfo?: PincodeInfo;
}

export function useLocationSearch(query: string) {
  return useQuery<LocationSearchResult>({
    queryKey: ['locations', 'search', query],
    queryFn: async (): Promise<LocationSearchResult> => {
      if (!query || query.length < 2) return { results: [] };

      // 6-digit pincode → proxy to India Post API
      if (/^\d{6}$/.test(query)) {
        const res = await fetch(`/api/pincode/${query}`);
        if (!res.ok) return { results: [] };
        const json = await res.json();
        return {
          results: (json.results ?? []) as LocationPickerOption[],
          pincodeInfo: json.district
            ? { pincode: query, district: json.district, state: json.state, offices: json.offices ?? [] }
            : undefined,
        };
      }

      // Free-text → search locations by name with parent info
      const { data, error } = await supabase
        .from('locations')
        .select('id, name, name_hi, code, type, slug, parent:parent_id(name)')
        .ilike('name', `%${query}%`)
        .limit(8);

      if (error) return { results: [] };

      return {
        results: (data ?? []).map((r) => {
          const parent = r.parent as unknown as { name: string } | null;
          return {
            id: r.id,
            name: r.name,
            nameHi: r.name_hi,
            code: r.code,
            type: r.type,
            slug: r.slug,
            parentName: parent?.name ?? null,
          };
        }),
      };
    },
    enabled: query.length >= 2,
    staleTime: 1000 * 60 * 5,
  });
}
