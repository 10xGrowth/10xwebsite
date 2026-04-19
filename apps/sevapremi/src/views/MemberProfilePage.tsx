'use client';

import Link from 'next/link';
import { ChevronLeft, Users, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@platform/ui';
import { useMemberCircles, getCategoryConfig } from '@platform/circles';
import type { MemberCircle } from '@platform/circles';

// ---------------------------------------------------------------------------
// Circle mini-card
// ---------------------------------------------------------------------------

function MiniCircleCard({ circle }: { circle: MemberCircle }) {
  const category = getCategoryConfig(circle.category);
  const CategoryIcon = category.icon;
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
      <Link href={`/circles/${circle.slug ?? circle.id}`} className="block group">
        <div className="bg-white rounded-xl border border-slate-200 p-4 hover:border-slate-300 hover:shadow-sm transition-all duration-200">
          <div className="flex items-center gap-2 mb-2">
            <span
              className={cn('inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full', category.bgColor, category.color)}
            >
              <CategoryIcon className="h-3 w-3" />
              {category.label}
            </span>
            <span className="text-xs text-slate-400 capitalize">{circle.status}</span>
          </div>
          <h4 className="text-sm font-semibold text-slate-800 group-hover:text-[var(--leaf-blue)] transition-colors line-clamp-1 mb-1">
            {circle.title}
          </h4>
          {circle.description && (
            <p className="text-xs text-slate-500 line-clamp-2 mb-2">{circle.description}</p>
          )}
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              {circle.memberCount} members
            </span>
            {circle.location && (
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {circle.location}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function CircleSection({
  title,
  circles,
  emptyText,
}: {
  title: string;
  circles: MemberCircle[];
  emptyText: string;
}) {
  return (
    <section>
      <h2 className="text-base font-semibold text-slate-700 mb-3">{title}</h2>
      {circles.length === 0 ? (
        <p className="text-sm text-slate-400 italic">{emptyText}</p>
      ) : (
        <div className="space-y-3">
          {circles.map((c) => (
            <MiniCircleCard key={c.id} circle={c} />
          ))}
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

interface MemberProfilePageProps {
  userId: string;
}

export function MemberProfilePage({ userId }: MemberProfilePageProps) {
  const { data, isLoading } = useMemberCircles(userId);

  if (isLoading) {
    return (
      <div className="flex justify-center py-24">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary" />
      </div>
    );
  }

  if (!data?.profile) {
    return (
      <div className="text-center py-24">
        <p className="text-muted-foreground">Profile not found.</p>
        <Link href="/circles" className="text-sm text-[var(--leaf-blue)] hover:underline mt-2 inline-block">
          ← Back to Circles
        </Link>
      </div>
    );
  }

  const { profile, leading, supporting, following } = data;
  const initials = profile.fullName
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <main className="min-h-screen bg-[#f8f7f4] pt-24 pb-16">
      {/* Back link */}
      <div className="max-w-3xl mx-auto px-4 sm:px-8 mb-6">
        <Link
          href="/circles"
          className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700 transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Circles
        </Link>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-8 space-y-8">
        {/* Profile header */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 flex items-center gap-5">
          <div className="w-16 h-16 rounded-full bg-[#FF9933]/15 flex items-center justify-center text-2xl font-bold text-[#FF9933] shrink-0">
            {initials}
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800">{profile.fullName}</h1>
            <p className="text-sm text-slate-500 mt-0.5">SevaPremi Changemaker</p>
            <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
              <span>{leading.length} circles led</span>
              <span>{supporting.length} circles joined</span>
              {following.length > 0 && <span>{following.length} circles followed</span>}
            </div>
          </div>
        </div>

        {/* Circles they lead */}
        <CircleSection
          title="Circles they lead"
          circles={leading}
          emptyText="Not leading any circles yet."
        />

        {/* Circles they support */}
        <CircleSection
          title="Circles they support"
          circles={supporting}
          emptyText="Not a member of any circles yet."
        />

        {/* Circles they follow */}
        {(following.length > 0) && (
          <CircleSection
            title="Circles they follow"
            circles={following}
            emptyText="Not following any circles yet."
          />
        )}
      </div>
    </main>
  );
}
