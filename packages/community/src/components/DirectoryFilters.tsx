'use client';

import { Search } from 'lucide-react';

interface FilterOption {
  label: string;
  value: string;
}

interface DirectoryFiltersProps {
  search: string;
  onSearchChange: (v: string) => void;
  facets?: {
    label: string;
    key: string;
    options: FilterOption[];
    value: string;
    onChange: (v: string) => void;
  }[];
  placeholder?: string;
}

export function DirectoryFilters({
  search,
  onSearchChange,
  facets,
  placeholder = 'Search...',
}: DirectoryFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Search bar */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-9 pr-4 py-2 text-sm border border-border rounded-xl bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Facet dropdowns */}
      {facets?.map((facet) => (
        <select
          key={facet.key}
          value={facet.value}
          onChange={(e) => facet.onChange(e.target.value)}
          className="text-sm border border-border rounded-xl px-3 py-2 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="">{facet.label}</option>
          {facet.options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ))}
    </div>
  );
}
