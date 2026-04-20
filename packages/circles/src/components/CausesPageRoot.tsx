'use client';

import Link from 'next/link';
import { Search } from 'lucide-react';
import { useState } from 'react';
import { CauseCard } from './CauseCard';
import { useCauses } from '../hooks/use-causes';

export function CausesPageRoot() {
  const { data, isLoading } = useCauses();
  const [query, setQuery] = useState('');

  const sectors = data?.sectors ?? [];

  const filtered = query.trim()
    ? sectors.map(s => ({
        ...s,
        causes: s.causes.filter(c =>
          c.label.toLowerCase().includes(query.toLowerCase())
        ),
      })).filter(s => s.causes.length > 0)
    : sectors;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="border-b border-border bg-muted/30 px-4 py-12 text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">Browse Causes</h1>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          Find a problem you care about. Join an existing circle or start your own.
        </p>

        {/* Search */}
        <div className="relative max-w-sm mx-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search causes…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10 space-y-12">
        {isLoading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="h-36 rounded-2xl bg-muted animate-pulse" />
            ))}
          </div>
        )}

        {!isLoading && filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-16">No causes found.</p>
        )}

        {filtered.map(sector => (
          <section key={sector.id}>
            {/* Sector heading */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground">{sector.label}</h2>
              {sector.circleCount > 0 && (
                <span className="text-xs text-muted-foreground">{sector.circleCount} circles</span>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {sector.causes.map(cause => (
                <CauseCard key={cause.id} cause={cause} />
              ))}
            </div>
          </section>
        ))}

        {/* CTA banner */}
        {!isLoading && (
          <div className="rounded-2xl bg-primary/5 border border-primary/20 p-8 text-center">
            <h3 className="text-lg font-semibold mb-2">Don't see your cause?</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Start a circle around any problem that matters to you.
            </p>
            <Link
              href="/circles/new"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Start a circle
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
