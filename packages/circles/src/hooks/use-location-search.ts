'use client';

import { useQuery } from '@tanstack/react-query';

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

      // Free-text → server API route (uses Drizzle, bypasses RLS)
      const res = await fetch(`/api/location-search?q=${encodeURIComponent(query)}`);
      if (!res.ok) return { results: [] };
      const json = await res.json();
      return { results: (json.results ?? []) as LocationPickerOption[] };
    },
    enabled: query.length >= 2,
    staleTime: 1000 * 60 * 5,
  });
}
