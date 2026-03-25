'use client';

import { useState } from 'react';
import { useAppConfig } from '@platform/config';
import { Search } from 'lucide-react';
import { useCircles } from '../hooks/use-circles';
import { CircleCard } from './CircleCard';
import { getAvailableCircleCategories } from '../lib/categories';

export function CircleFeed() {
  const appConfig = useAppConfig();
  const categories = getAvailableCircleCategories(appConfig);
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
  const [searchLocation, setSearchLocation] = useState('');

  const { data: circles, isLoading } = useCircles({
    category: selectedCategory,
    location: searchLocation || undefined,
  });

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="space-y-4">
        {/* Location search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by location..."
            value={searchLocation}
            onChange={(e) => setSearchLocation(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory(undefined)}
            className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${
              !selectedCategory
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-card text-muted-foreground border-border hover:border-primary/30'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(selectedCategory === cat.value ? undefined : cat.value)}
              className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${
                selectedCategory === cat.value
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-card text-muted-foreground border-border hover:border-primary/30'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="flex justify-center py-16">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary" />
        </div>
      )}

      {/* Empty state */}
      {!isLoading && (!circles || circles.length === 0) && (
        <div className="text-center py-16">
          <p className="text-muted-foreground mb-2">No circles found.</p>
          <p className="text-sm text-muted-foreground">
            {selectedCategory || searchLocation
              ? 'Try adjusting your filters.'
              : 'Be the first to start a circle!'}
          </p>
        </div>
      )}

      {/* Grid */}
      {circles && circles.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {circles.map((circle) => (
            <CircleCard key={circle.id} circle={circle} />
          ))}
        </div>
      )}
    </div>
  );
}
