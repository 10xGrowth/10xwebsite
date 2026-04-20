'use client';

import { useQuery } from '@tanstack/react-query';

export interface SubProblem {
  id: string;
  slug: string;
  label: string;
  labelHi?: string | null;
  circleCount: number;
}

export interface CauseSummary {
  id: string;
  slug: string;
  label: string;
  labelHi?: string | null;
  color?: string | null;
  icon?: string | null;
  level: number;
  subProblemsCount: number;
  circleCount: number;
}

export interface Sector {
  id: string;
  slug: string;
  label: string;
  labelHi?: string | null;
  icon?: string | null;
  color?: string | null;
  circleCount: number;
  causes: CauseSummary[];
}

export interface CauseDetail {
  cause: {
    id: string;
    slug: string;
    label: string;
    labelHi?: string | null;
    icon?: string | null;
    color?: string | null;
    level: number;
  };
  sector: Sector | null;
  subProblems: SubProblem[];
  circles: CircleSnippet[];
  totalCircles: number;
}

export interface CircleSnippet {
  id: string;
  slug?: string | null;
  publicId?: string | null;
  title: string;
  description: string;
  status: string;
  location?: string | null;
  state?: string | null;
  city?: string | null;
  imageUrl?: string | null;
  targetMembers?: number | null;
  primaryCategoryId?: string | null;
  createdAt: string;
}

export function useCauses() {
  return useQuery<{ sectors: Sector[] }>({
    queryKey: ['causes'],
    queryFn: async () => {
      const res = await fetch('/api/causes');
      if (!res.ok) return { sectors: [] };
      return res.json();
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function useCause(slug: string) {
  return useQuery<CauseDetail | null>({
    queryKey: ['causes', slug],
    queryFn: async () => {
      const res = await fetch(`/api/causes/${slug}`);
      if (res.status === 404) return null;
      if (!res.ok) return null;
      return res.json();
    },
    enabled: !!slug,
    staleTime: 5 * 60 * 1000,
  });
}
