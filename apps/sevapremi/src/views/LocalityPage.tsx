'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  ChevronRight,
  SlidersHorizontal,
  X,
  AlertCircle,
  Users,
  CheckCircle2,
  RefreshCw,
  Leaf,
  BookOpen,
  HeartPulse,
  Droplets,
  UserCheck,
  Tractor,
  Calendar,
} from 'lucide-react';
import { cn } from '@platform/ui';
import {
  useLocalityBySlug,
  useLocalityProblems,
  useLocalityCircles,
} from '@platform/circles';
import type { LocalityProblem, LocalityCircle } from '@platform/circles';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const CATEGORY_OPTIONS = [
  { value: 'environment', label: 'Environment', color: '#16a34a', Icon: Leaf },
  { value: 'education', label: 'Education', color: '#2563eb', Icon: BookOpen },
  { value: 'health', label: 'Health', color: '#dc2626', Icon: HeartPulse },
  { value: 'sanitation', label: 'Sanitation', color: '#0891b2', Icon: Droplets },
  {
    value: 'womens_empowerment',
    label: "Women's Empowerment",
    color: '#7c3aed',
    Icon: UserCheck,
  },
  {
    value: 'rural_development',
    label: 'Rural Development',
    color: '#d97706',
    Icon: Tractor,
  },
] as const;

const PROBLEM_STATUS_OPTIONS = [
  { value: 'open', label: 'Open' },
  { value: 'solving', label: 'Solving' },
  { value: 'solved', label: 'Solved' },
] as const;

const TIER_LABELS: Record<string, string> = {
  metro: 'Metro City',
  city: 'City',
  town: 'Town',
  village: 'Village',
};

// ---------------------------------------------------------------------------
// Skeleton loader
// ---------------------------------------------------------------------------

function CardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 animate-pulse">
      <div className="flex items-center gap-2 mb-3">
        <div className="h-5 w-24 bg-slate-200 rounded-full" />
        <div className="h-5 w-16 bg-slate-100 rounded-full ml-auto" />
      </div>
      <div className="h-5 w-3/4 bg-slate-200 rounded mb-2" />
      <div className="h-4 w-full bg-slate-100 rounded mb-1" />
      <div className="h-4 w-5/6 bg-slate-100 rounded mb-4" />
      <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
        <div className="h-4 w-20 bg-slate-100 rounded" />
      </div>
    </div>
  );
}

function SectionSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Filter Panel
// ---------------------------------------------------------------------------

interface FilterPanelProps {
  selectedCategories: string[];
  onToggleCategory: (v: string) => void;
  selectedProblemStatuses: string[];
  onToggleProblemStatus: (v: string) => void;
  onClearAll: () => void;
}

function FilterPanel({
  selectedCategories,
  onToggleCategory,
  selectedProblemStatuses,
  onToggleProblemStatus,
  onClearAll,
}: FilterPanelProps) {
  const hasFilters =
    selectedCategories.length > 0 || selectedProblemStatuses.length > 0;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[var(--seva-charcoal)]">
          Filters
        </h3>
        {hasFilters && (
          <button
            onClick={onClearAll}
            className="text-xs text-[var(--leaf-blue)] hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Categories */}
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">
          Category
        </p>
        <ul className="space-y-2">
          {CATEGORY_OPTIONS.map(({ value, label, color, Icon }) => {
            const checked = selectedCategories.includes(value);
            return (
              <li key={value}>
                <label className="flex items-center gap-2.5 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={checked}
                    onChange={() => onToggleCategory(value)}
                  />
                  <span
                    className={cn(
                      'flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
                      checked
                        ? 'border-transparent'
                        : 'border-slate-300 bg-white group-hover:border-slate-400',
                    )}
                    style={checked ? { backgroundColor: color } : undefined}
                  >
                    {checked && (
                      <svg
                        className="h-2.5 w-2.5 text-white"
                        viewBox="0 0 12 12"
                        fill="none"
                      >
                        <path
                          d="M2 6l3 3 5-5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>
                  <span
                    className="flex items-center gap-1.5 text-sm text-slate-700"
                    style={{ color: checked ? color : undefined }}
                  >
                    <span
                      className="inline-block h-2 w-2 rounded-full shrink-0"
                      style={{ backgroundColor: color }}
                    />
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    {label}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Problem Status */}
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">
          Problems
        </p>
        <ul className="space-y-2">
          {PROBLEM_STATUS_OPTIONS.map(({ value, label }) => {
            const checked = selectedProblemStatuses.includes(value);
            return (
              <li key={value}>
                <label className="flex items-center gap-2.5 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={checked}
                    onChange={() => onToggleProblemStatus(value)}
                  />
                  <span
                    className={cn(
                      'flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
                      checked
                        ? 'bg-[var(--leaf-blue)] border-transparent'
                        : 'border-slate-300 bg-white group-hover:border-slate-400',
                    )}
                  >
                    {checked && (
                      <svg
                        className="h-2.5 w-2.5 text-white"
                        viewBox="0 0 12 12"
                        fill="none"
                      >
                        <path
                          d="M2 6l3 3 5-5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>
                  <span className="text-sm text-slate-700">{label}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Problem Card
// ---------------------------------------------------------------------------

function formatRelativeDate(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

function ProblemStatusBadge({ status }: { status: string | null }) {
  const s = status ?? 'open';
  const config: Record<string, { label: string; className: string }> = {
    open: {
      label: 'Open',
      className: 'bg-red-50 text-red-700 border border-red-200',
    },
    solving: {
      label: 'Solving',
      className: 'bg-amber-50 text-amber-700 border border-amber-200',
    },
    solved: {
      label: 'Solved',
      className: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    },
  };
  const { label, className } = config[s] ?? config.open;
  return (
    <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full', className)}>
      {label}
    </span>
  );
}

function ProblemCard({ problem }: { problem: LocalityProblem }) {
  const firstCat = problem.categories[0];
  const catConfig = firstCat
    ? CATEGORY_OPTIONS.find((c) => c.value === firstCat.slug)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-slate-300 hover:shadow-sm transition-all duration-200"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-2 flex-wrap">
          {catConfig && (
            <span
              className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-0.5 rounded-full"
              style={{
                backgroundColor: catConfig.color + '18',
                color: catConfig.color,
              }}
            >
              <catConfig.Icon className="h-3 w-3" />
              {catConfig.label}
            </span>
          )}
          <ProblemStatusBadge status={problem.problemStatus} />
        </div>
        <div className="flex items-center gap-1 text-xs text-slate-400 shrink-0">
          <Calendar className="h-3 w-3" />
          {formatRelativeDate(problem.createdAt)}
        </div>
      </div>

      <h4 className="text-base font-semibold text-[var(--seva-charcoal)] line-clamp-2 mb-1.5">
        {problem.title}
      </h4>

      {problem.description && (
        <p className="text-sm text-slate-500 line-clamp-2">
          {problem.description}
        </p>
      )}
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Circle Card (locality variant — lighter than the full CircleCard)
// ---------------------------------------------------------------------------

function LocalityCircleCard({ circle }: { circle: LocalityCircle }) {
  const catConfig = CATEGORY_OPTIONS.find((c) => c.value === circle.category);

  const statusConfig: Record<string, { label: string; className: string }> = {
    active: {
      label: 'Active',
      className: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    },
    completed: {
      label: 'Completed',
      className: 'bg-blue-50 text-blue-700 border border-blue-200',
    },
    draft: {
      label: 'Draft',
      className: 'bg-slate-100 text-slate-600 border border-slate-200',
    },
    archived: {
      label: 'Archived',
      className: 'bg-slate-100 text-slate-500 border border-slate-200',
    },
  };
  const sc = statusConfig[circle.status] ?? statusConfig.active;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Link href={`/circles/${circle.slug ?? circle.id}`} className="block group">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-slate-300 hover:shadow-sm transition-all duration-200">
          <div className="flex items-start justify-between gap-3 mb-2">
            <div className="flex items-center gap-2 flex-wrap">
              {catConfig && (
                <span
                  className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-0.5 rounded-full"
                  style={{
                    backgroundColor: catConfig.color + '18',
                    color: catConfig.color,
                  }}
                >
                  <catConfig.Icon className="h-3 w-3" />
                  {catConfig.label}
                </span>
              )}
              <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full', sc.className)}>
                {sc.label}
              </span>
            </div>
            <div className="flex items-center gap-1 text-xs text-slate-400 shrink-0">
              <Calendar className="h-3 w-3" />
              {formatRelativeDate(circle.createdAt)}
            </div>
          </div>

          <h4 className="text-base font-semibold text-[var(--seva-charcoal)] group-hover:text-[var(--leaf-blue)] transition-colors line-clamp-2 mb-1.5">
            {circle.title}
          </h4>

          {circle.description && (
            <p className="text-sm text-slate-500 line-clamp-2 mb-3">
              {circle.description}
            </p>
          )}

          <div className="flex items-center gap-1.5 text-xs text-slate-400 pt-3 border-t border-slate-100">
            <Users className="h-3.5 w-3.5" />
            <span>{circle.memberCount} members</span>
            {(circle.city ?? circle.state) && (
              <>
                <span className="mx-1">·</span>
                <MapPin className="h-3.5 w-3.5" />
                <span>{circle.city ?? circle.state}</span>
              </>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Section components
// ---------------------------------------------------------------------------

interface ProblemsSectionProps {
  locationId: string | undefined;
  selectedCategories: string[];
  selectedProblemStatuses: string[];
}

function ProblemsSection({
  locationId,
  selectedCategories,
  selectedProblemStatuses,
}: ProblemsSectionProps) {
  const statusFilter =
    selectedProblemStatuses.length > 0 ? selectedProblemStatuses : ['open'];

  const { data: problems, isLoading } = useLocalityProblems(
    locationId,
    selectedCategories,
    statusFilter,
  );

  return (
    <section>
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-2">
          <AlertCircle className="h-5 w-5 text-red-500" />
          <h2 className="text-lg font-semibold text-[var(--seva-charcoal)]">
            Unsolved Problems
          </h2>
        </div>
        {!isLoading && problems !== undefined && (
          <span className="inline-flex items-center justify-center h-5 min-w-[1.25rem] px-1.5 text-xs font-semibold bg-red-100 text-red-700 rounded-full">
            {problems.length}
          </span>
        )}
      </div>

      {isLoading ? (
        <SectionSkeleton />
      ) : !problems || problems.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
          <AlertCircle className="h-8 w-8 text-slate-300 mx-auto mb-3" />
          <p className="text-sm font-medium text-slate-500">
            No open problems reported yet.
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Be the first to report a problem in this locality.
          </p>
        </div>
      ) : (
        <AnimatePresence mode="popLayout">
          <div className="space-y-4">
            {problems.map((p) => (
              <ProblemCard key={p.id} problem={p} />
            ))}
          </div>
        </AnimatePresence>
      )}
    </section>
  );
}

interface CirclesSectionProps {
  locationId: string | undefined;
  circleStatus: 'active' | 'completed';
  selectedCategories: string[];
}

function CirclesSection({
  locationId,
  circleStatus,
  selectedCategories,
}: CirclesSectionProps) {
  const { data: circles, isLoading } = useLocalityCircles(
    locationId,
    circleStatus,
    selectedCategories,
  );

  const isActive = circleStatus === 'active';
  const title = isActive ? 'Solving' : 'Solved';
  const subtitle = isActive
    ? 'Circles actively working on problems'
    : 'Circles that created lasting change';
  const TitleIcon = isActive ? RefreshCw : CheckCircle2;
  const iconClass = isActive ? 'text-amber-500' : 'text-emerald-500';
  const countClass = isActive
    ? 'bg-amber-100 text-amber-700'
    : 'bg-emerald-100 text-emerald-700';

  return (
    <section>
      <div className="flex items-center gap-3 mb-1">
        <div className="flex items-center gap-2">
          <TitleIcon className={cn('h-5 w-5', iconClass)} />
          <h2 className="text-lg font-semibold text-[var(--seva-charcoal)]">
            {title}
          </h2>
        </div>
        {!isLoading && circles !== undefined && (
          <span
            className={cn(
              'inline-flex items-center justify-center h-5 min-w-[1.25rem] px-1.5 text-xs font-semibold rounded-full',
              countClass,
            )}
          >
            {circles.length}
          </span>
        )}
      </div>
      <p className="text-sm text-slate-500 mb-4">{subtitle}</p>

      {isLoading ? (
        <SectionSkeleton />
      ) : !circles || circles.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
          <TitleIcon className={cn('h-8 w-8 mx-auto mb-3 opacity-30', iconClass)} />
          <p className="text-sm font-medium text-slate-500">
            {isActive
              ? 'No active circles in this locality yet.'
              : 'No completed circles yet.'}
          </p>
          {isActive && (
            <Link
              href="/circles/create"
              className="inline-block mt-3 text-xs font-medium text-[var(--leaf-blue)] hover:underline"
            >
              Start a Circle
            </Link>
          )}
        </div>
      ) : (
        <AnimatePresence mode="popLayout">
          <div className="space-y-4">
            {circles.map((c) => (
              <LocalityCircleCard key={c.id} circle={c} />
            ))}
          </div>
        </AnimatePresence>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------
// Tier badge
// ---------------------------------------------------------------------------

function TierBadge({ tier }: { tier: string }) {
  const label = TIER_LABELS[tier] ?? tier;
  const colorMap: Record<string, string> = {
    metro: 'bg-purple-100 text-purple-700 border-purple-200',
    city: 'bg-blue-100 text-blue-700 border-blue-200',
    town: 'bg-teal-100 text-teal-700 border-teal-200',
    village: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  };
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 text-xs font-medium px-2.5 py-0.5 rounded-full border',
        colorMap[tier] ?? 'bg-slate-100 text-slate-600 border-slate-200',
      )}
    >
      <MapPin className="h-3 w-3" />
      {label}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Main LocalityPage
// ---------------------------------------------------------------------------

interface LocalityPageProps {
  slug: string;
}

export function LocalityPage({ slug }: LocalityPageProps) {
  const { data: location, isLoading: locationLoading } = useLocalityBySlug(slug);

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedProblemStatuses, setSelectedProblemStatuses] = useState<string[]>([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  function toggleCategory(v: string) {
    setSelectedCategories((prev) =>
      prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v],
    );
  }

  function toggleProblemStatus(v: string) {
    setSelectedProblemStatuses((prev) =>
      prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v],
    );
  }

  function clearAllFilters() {
    setSelectedCategories([]);
    setSelectedProblemStatuses([]);
  }

  const locationId = location?.id;
  const locationName = location?.name ?? slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  const filterProps: FilterPanelProps = {
    selectedCategories,
    onToggleCategory: toggleCategory,
    selectedProblemStatuses,
    onToggleProblemStatus: toggleProblemStatus,
    onClearAll: clearAllFilters,
  };

  const activeFilterCount = selectedCategories.length + selectedProblemStatuses.length;

  return (
    <main className="min-h-screen bg-[#f8f7f4] pt-20">
      {/* Hero header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-slate-400 mb-4">
            <Link href="/" className="hover:text-slate-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link
              href="/localities"
              className="hover:text-slate-600 transition-colors"
            >
              Localities
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-slate-600 font-medium">{locationName}</span>
          </nav>

          {locationLoading ? (
            <div className="animate-pulse space-y-3">
              <div className="h-8 w-56 bg-slate-200 rounded" />
              <div className="h-5 w-32 bg-slate-100 rounded" />
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-end gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-3 flex-wrap mb-1">
                  <h1 className="text-2xl sm:text-3xl font-bold text-[var(--seva-charcoal)]">
                    {locationName}
                  </h1>
                  {location?.nameHi && (
                    <span
                      className="text-xl font-semibold text-slate-400"
                      style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
                    >
                      {location.nameHi}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  {location?.tier && <TierBadge tier={location.tier} />}
                  <span className="text-sm text-slate-500">
                    Circles, Problems &amp; Changemakers
                  </span>
                </div>
              </div>

              <Link
                href="/circles/create"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--leaf-blue)] hover:bg-[#0047b8] text-white text-sm font-semibold rounded-xl transition-colors shrink-0"
              >
                Start a Circle
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8">
        <div className="flex gap-8 items-start">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block w-64 shrink-0 sticky top-24">
            <FilterPanel {...filterProps} />
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0 space-y-10">
            {/* Mobile filter button */}
            <div className="lg:hidden">
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-[var(--seva-charcoal)] hover:border-slate-300 transition-colors"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="inline-flex items-center justify-center h-5 w-5 text-xs font-bold bg-[var(--leaf-blue)] text-white rounded-full">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>

            {/* Unsolved Problems */}
            <ProblemsSection
              locationId={locationId}
              selectedCategories={selectedCategories}
              selectedProblemStatuses={selectedProblemStatuses}
            />

            {/* Solving (active circles) */}
            <CirclesSection
              locationId={locationId}
              circleStatus="active"
              selectedCategories={selectedCategories}
            />

            {/* Solved (completed circles) */}
            <CirclesSection
              locationId={locationId}
              circleStatus="completed"
              selectedCategories={selectedCategories}
            />
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-40 lg:hidden"
              onClick={() => setMobileFiltersOpen(false)}
            />
            <motion.div
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed right-0 top-0 h-full w-80 max-w-full bg-[#f8f7f4] z-50 overflow-y-auto p-5 shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-base font-semibold text-[var(--seva-charcoal)]">
                  Filters
                </h2>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-200 transition-colors"
                >
                  <X className="h-4 w-4 text-slate-500" />
                </button>
              </div>
              <FilterPanel {...filterProps} />
              <div className="mt-6">
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="w-full py-2.5 bg-[var(--leaf-blue)] text-white text-sm font-semibold rounded-xl hover:bg-[#0047b8] transition-colors"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
