'use client';

import { useQuery } from '@tanstack/react-query';

export interface SubCause {
  id: string;
  slug: string;
  label: string;
  labelHi: string | null;
  color: string | null;
  icon: string | null;
  circleCount: number;
  subProblemsCount: number;
}

export interface Sector {
  id: string;
  slug: string;
  label: string;
  labelHi: string | null;
  icon: string | null;
  color: string | null;
  circleCount: number;
  causes: SubCause[];
}

export function useCategories() {
  return useQuery<{ sectors: Sector[] }>({
    queryKey: ['categories'],
    queryFn: async () => {
      const res = await fetch('/api/causes');
      if (!res.ok) return { sectors: [] };
      return res.json();
    },
    staleTime: 1000 * 60 * 10,
  });
}
