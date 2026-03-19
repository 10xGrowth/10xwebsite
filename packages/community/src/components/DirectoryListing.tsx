'use client';

import { useState, useMemo } from 'react';
import { usePosts } from '../hooks/use-posts';
import { DirectoryCard } from './DirectoryCard';
import { DirectoryFilters } from './DirectoryFilters';
import type { PostType } from '@platform/db';

interface FacetConfig {
  label: string;
  key: string;
  options: { label: string; value: string }[];
  metadataKey: string;
}

interface DirectoryListingProps {
  postType: PostType;
  title: string;
  description?: string;
  searchPlaceholder?: string;
  facets?: FacetConfig[];
}

export function DirectoryListing({
  postType,
  title,
  description,
  searchPlaceholder,
  facets = [],
}: DirectoryListingProps) {
  const [search, setSearch] = useState('');
  const [facetValues, setFacetValues] = useState<Record<string, string>>({});

  const { data: posts, isLoading } = usePosts({ postType, includeCrossApp: true });

  const filtered = useMemo(() => {
    if (!posts) return [];
    return posts.filter((post: any) => {
      const searchLower = search.toLowerCase();
      const matchesSearch =
        !search ||
        (post.title ?? '').toLowerCase().includes(searchLower) ||
        post.description.toLowerCase().includes(searchLower);

      const matchesFacets = facets.every((facet: FacetConfig) => {
        const selected = facetValues[facet.key];
        if (!selected) return true;
        const metaValue = (post.metadata as any)?.[facet.metadataKey];
        return metaValue?.toLowerCase().includes(selected.toLowerCase());
      });

      return matchesSearch && matchesFacets;
    });
  }, [posts, search, facetValues, facets]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">{title}</h1>
        {description && <p className="mt-2 text-muted-foreground">{description}</p>}
      </div>

      <DirectoryFilters
        search={search}
        onSearchChange={setSearch}
        placeholder={searchPlaceholder ?? `Search ${title.toLowerCase()}...`}
        facets={facets.map((f: FacetConfig) => ({
          label: f.label,
          key: f.key,
          options: f.options,
          value: facetValues[f.key] ?? '',
          onChange: (v: string) => setFacetValues((prev) => ({ ...prev, [f.key]: v })),
        }))}
      />

      {isLoading && (
        <div className="flex justify-center py-16">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary" />
        </div>
      )}

      {!isLoading && filtered.length === 0 && (
        <div className="text-center py-16 rounded-2xl border border-dashed border-border">
          <p className="text-muted-foreground text-sm">No results found.</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((post) => (
          <DirectoryCard key={post.id} post={post as any} />
        ))}
      </div>
    </div>
  );
}
