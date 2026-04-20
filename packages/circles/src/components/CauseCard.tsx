'use client';

import Link from 'next/link';
import {
  Leaf, BookOpen, Heart, Droplets, Users, Home,
  Waves, Lightbulb, Sprout, Wind, Sun, Globe,
  ArrowRight,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@platform/ui';
import type { CauseSummary } from '../hooks/use-causes';

const ICON_MAP: Record<string, LucideIcon> = {
  Leaf, BookOpen, Heart, Droplets, Users, Home,
  Waves, Lightbulb, Sprout, Wind, Sun, Globe,
};

interface CauseCardProps {
  cause: CauseSummary;
  sectorLabel?: string;
}

export function CauseCard({ cause, sectorLabel }: CauseCardProps) {
  const Icon: LucideIcon = cause.icon ? (ICON_MAP[cause.icon] ?? Leaf) : Leaf;
  const color = cause.color ?? '#16a34a';

  return (
    <Link href={`/causes/${cause.slug}`} className="block group">
      <div className="relative bg-card rounded-2xl border border-border p-5 h-full flex flex-col hover:border-primary/30 hover:shadow-md transition-all duration-200">
        {/* Icon */}
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 shrink-0"
          style={{ backgroundColor: `${color}18` }}
        >
          <Icon className="h-5 w-5" style={{ color }} />
        </div>

        {/* Sector badge */}
        {sectorLabel && (
          <span className="text-xs text-muted-foreground mb-1">{sectorLabel}</span>
        )}

        {/* Title */}
        <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
          {cause.label}
        </h3>

        {/* Stats */}
        <div className="flex items-center gap-3 mt-auto pt-4 text-xs text-muted-foreground">
          {cause.subProblemsCount > 0 && (
            <span>{cause.subProblemsCount} focus areas</span>
          )}
          <span className="ml-auto flex items-center gap-1 font-medium" style={{ color }}>
            {cause.circleCount > 0 ? `${cause.circleCount} circles` : 'Be first'}
            <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
          </span>
        </div>
      </div>
    </Link>
  );
}
