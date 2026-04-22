'use client';

import { useQuery } from '@tanstack/react-query';

export interface DiscoveryCircle {
  id:            string;
  publicId:      string | null;
  slug:          string | null;
  title:         string;
  description:   string;
  category:      string;
  location:      string | null;
  city:          string | null;
  state:         string | null;
  imageUrl:      string | null;
  targetMembers: number | null;
  memberCount:   number;
  creatorName:   string;
  creatorAvatar: string | null;
  createdAt:     string;
}

export interface DiscoveryChangeleader {
  userId:      string;
  name:        string;
  avatar:      string | null;
  circleCount: number;
}

export interface DiscoveryFeaturedMember {
  userId:     string;
  profileId:  string;
  name:       string;
  avatar:     string | null;
  title:      string;
  bio:        string | null;
  featuredAt: string | null;
}

export interface HomeDiscoveryResult {
  circles:       DiscoveryCircle[];
  changeleaders: DiscoveryChangeleader[];
  volunteers:    DiscoveryFeaturedMember[];
  donors:        DiscoveryFeaturedMember[];
  fallbackLevel: 'city' | 'state' | 'india';
  meta:          { categoryId: string | null; locationId: string | null };
}

export function useHomeDiscovery(categoryId?: string, locationId?: string) {
  return useQuery<HomeDiscoveryResult>({
    queryKey: ['home-discovery', categoryId ?? null, locationId ?? null],
    queryFn: async () => {
      const p = new URLSearchParams();
      if (categoryId) p.set('categoryId', categoryId);
      if (locationId) p.set('locationId', locationId);
      const res = await fetch(`/api/home-discovery?${p.toString()}`);
      if (!res.ok) throw new Error('home-discovery fetch failed');
      return res.json();
    },
    enabled: !!categoryId,
    staleTime: 2 * 60 * 1000,
  });
}
