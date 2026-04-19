'use client';

import { useState } from 'react';
import { useAppConfig } from '@platform/config';
import { ChevronDown } from 'lucide-react';
import { useCircles } from '../hooks/use-circles';
import { useLocations, useCities } from '../hooks/use-locations';
import { CircleCard } from './CircleCard';
import { getAvailableCircleCategories } from '../lib/categories';

export function CircleFeed() {
  const appConfig = useAppConfig();
  const categories = getAvailableCircleCategories(appConfig);

  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
  const [selectedStateId, setSelectedStateId] = useState<string | undefined>();
  const [selectedStateName, setSelectedStateName] = useState<string | undefined>();
  const [selectedCityName, setSelectedCityName] = useState<string | undefined>();

  const { data: states = [], isLoading: statesLoading } = useLocations();
  const { data: cities = [] } = useCities(selectedStateId);

  const { data: circles, isLoading } = useCircles({
    category: selectedCategory,
    state: selectedStateName,
    city: selectedCityName,
  });

  function handleStateChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const stateId = e.target.value || undefined;
    const state = states.find((s) => s.id === stateId);
    setSelectedStateId(stateId);
    setSelectedStateName(state?.name);
    setSelectedCityName(undefined);
  }

  function handleCityChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const cityName = e.target.value || undefined;
    setSelectedCityName(cityName);
  }

  const hasFilters = selectedCategory || selectedStateName || selectedCityName;

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="space-y-4">
        {/* Location dropdowns */}
        <div className="flex gap-3">
          <div className="relative flex-1">
            <select
              value={selectedStateId ?? ''}
              onChange={handleStateChange}
              disabled={statesLoading}
              className="w-full appearance-none pl-4 pr-9 py-2.5 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-foreground disabled:opacity-50"
            >
              <option value="">All States</option>
              {states.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          </div>

          <div className="relative flex-1">
            <select
              value={selectedCityName ?? ''}
              onChange={handleCityChange}
              disabled={!selectedStateId || cities.length === 0}
              className="w-full appearance-none pl-4 pr-9 py-2.5 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-foreground disabled:opacity-50"
            >
              <option value="">All Cities</option>
              {cities.map((c) => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          </div>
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
            {hasFilters ? 'Try adjusting your filters.' : 'Be the first to start a circle!'}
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
