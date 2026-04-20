'use client';

import Link from 'next/link';
import {
  Leaf, BookOpen, Heart, Droplets, Users, Home,
  Waves, Lightbulb, Sprout, Wind, Sun, Globe,
  ArrowLeft, MapPin, Plus, Users2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cn, circleUrl } from '@platform/ui';
import { useCause } from '../hooks/use-causes';
import { useState } from 'react';

const ICON_MAP: Record<string, LucideIcon> = {
  Leaf, BookOpen, Heart, Droplets, Users, Home,
  Waves, Lightbulb, Sprout, Wind, Sun, Globe,
};

interface CauseDetailRootProps {
  slug: string;
}

export function CauseDetailRoot({ slug }: CauseDetailRootProps) {
  const { data, isLoading } = useCause(slug);
  const [activeSubProblem, setActiveSubProblem] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="h-48 bg-muted animate-pulse" />
        <div className="max-w-5xl mx-auto px-4 py-8 space-y-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-28 rounded-2xl bg-muted animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Cause not found.</p>
          <Link href="/causes" className="text-primary text-sm hover:underline">← Back to causes</Link>
        </div>
      </div>
    );
  }

  const { cause, sector, subProblems, circles } = data;
  const Icon: LucideIcon = cause.icon ? (ICON_MAP[cause.icon] ?? Leaf) : Leaf;
  const color = cause.color ?? '#16a34a';

  const visibleCircles = activeSubProblem
    ? circles.filter(c => c.primaryCategoryId === activeSubProblem)
    : circles;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="border-b border-border" style={{ background: `linear-gradient(135deg, ${color}12, ${color}06)` }}>
        <div className="max-w-5xl mx-auto px-4 py-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link href="/causes" className="hover:text-foreground transition-colors">Causes</Link>
            {sector && (
              <>
                <span>/</span>
                <Link href={`/causes/${sector.slug}`} className="hover:text-foreground transition-colors">
                  {sector.label}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-foreground font-medium">{cause.label}</span>
          </div>

          <div className="flex items-start gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${color}20` }}
            >
              <Icon className="h-7 w-7" style={{ color }} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground mb-1">{cause.label}</h1>
              {sector && (
                <span className="text-sm text-muted-foreground">{sector.label}</span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Sub-problems filter */}
        {subProblems.length > 0 && (
          <div className="mb-8">
            <h2 className="text-sm font-medium text-muted-foreground mb-3">Focus areas</h2>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveSubProblem(null)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-sm border transition-colors',
                  !activeSubProblem
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border text-muted-foreground hover:border-primary/50'
                )}
              >
                All circles
              </button>
              {subProblems.map(sp => (
                <button
                  key={sp.id}
                  onClick={() => setActiveSubProblem(sp.id === activeSubProblem ? null : sp.id)}
                  className={cn(
                    'px-3 py-1.5 rounded-full text-sm border transition-colors',
                    activeSubProblem === sp.id
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border text-muted-foreground hover:border-primary/50'
                  )}
                >
                  {sp.label}
                  {sp.circleCount > 0 && (
                    <span className="ml-1.5 opacity-60">{sp.circleCount}</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Circles grid */}
        {visibleCircles.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {visibleCircles.map(circle => (
              <Link
                key={circle.id}
                href={circleUrl({ id: circle.id, slug: circle.slug, publicId: circle.publicId })}
                className="block group"
              >
                <div className="bg-card rounded-2xl border border-border p-5 h-full hover:border-primary/30 hover:shadow-md transition-all">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1 mb-1.5">
                    {circle.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    {circle.description}
                  </p>
                  {(circle.city || circle.state) && (
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" />
                      {[circle.city, circle.state].filter(Boolean).join(', ')}
                    </div>
                  )}
                  {!circle.city && !circle.state && (
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Globe className="h-3.5 w-3.5" />
                      Virtual / Global
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border border-dashed border-border rounded-2xl mb-10">
            <Users2 className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <p className="font-medium mb-1">No circles yet</p>
            <p className="text-sm text-muted-foreground mb-5">
              Be the first to tackle{' '}
              {activeSubProblem
                ? subProblems.find(sp => sp.id === activeSubProblem)?.label ?? cause.label
                : cause.label}{' '}
              in your area.
            </p>
            <Link
              href={`/circles/new?cause=${cause.slug}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              <Plus className="h-4 w-4" />
              Start a circle
            </Link>
          </div>
        )}

        {/* Always-visible start circle CTA */}
        {visibleCircles.length > 0 && (
          <div className="flex items-center justify-between rounded-2xl bg-muted/40 border border-border px-6 py-4">
            <div>
              <p className="font-medium text-sm">Working on {cause.label} in your area?</p>
              <p className="text-xs text-muted-foreground mt-0.5">Start a circle and bring people together.</p>
            </div>
            <Link
              href={`/circles/new?cause=${cause.slug}`}
              className="shrink-0 ml-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              <Plus className="h-4 w-4" />
              Start a circle
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
