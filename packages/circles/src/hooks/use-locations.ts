'use client';

import { useQuery } from '@tanstack/react-query';
import { supabase } from '@platform/auth';

export interface LocationOption {
  id: string;
  name: string;
  nameHi: string | null;
  code: string | null;
}

export function useLocations() {
  return useQuery({
    queryKey: ['locations', 'states'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('locations')
        .select('id, name, name_hi, code')
        .eq('type', 'state')
        .order('name');
      if (error) {
        console.error('Error fetching states:', error);
        return [];
      }
      return (data ?? []).map((r) => ({ id: r.id, name: r.name, nameHi: r.name_hi, code: r.code })) as LocationOption[];
    },
    staleTime: 1000 * 60 * 60,
  });
}

export function useCities(stateId: string | undefined) {
  return useQuery({
    queryKey: ['locations', 'cities', stateId],
    queryFn: async () => {
      if (!stateId) return [];
      const { data, error } = await supabase
        .from('locations')
        .select('id, name, name_hi')
        .eq('type', 'city')
        .eq('parent_id', stateId)
        .order('name');
      if (error) {
        console.error('Error fetching cities:', error);
        return [];
      }
      return (data ?? []).map((r) => ({ id: r.id, name: r.name, nameHi: r.name_hi, code: null })) as LocationOption[];
    },
    enabled: !!stateId,
    staleTime: 1000 * 60 * 60,
  });
}
