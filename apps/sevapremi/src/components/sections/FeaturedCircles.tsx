'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Users, Target } from 'lucide-react';
import { useRef } from 'react';
import { useCircles } from '@platform/circles';

const CATEGORY_STYLES: Record<string, { bg: string; text: string; dot: string; fallback: string }> = {
  environment:        { bg: 'bg-[#007D4F]/12', text: 'text-[#007D4F]', dot: 'bg-[#007D4F]', fallback: 'from-[#007D4F] to-[#38768B]' },
  health:             { bg: 'bg-[#D87E8C]/12', text: 'text-[#A0404A]', dot: 'bg-[#D87E8C]', fallback: 'from-[#D87E8C] to-[#B97E9C]' },
  education:          { bg: 'bg-[#ECEC2B]/20', text: 'text-[#8B8B00]', dot: 'bg-[#ECEC2B]', fallback: 'from-[#ECEC2B] to-[#D4A017]' },
  sanitation:         { bg: 'bg-[#38768B]/12', text: 'text-[#38768B]', dot: 'bg-[#38768B]', fallback: 'from-[#38768B] to-[#0056D6]' },
  rural_development:  { bg: 'bg-[#0056D6]/10', text: 'text-[#0056D6]', dot: 'bg-[#0056D6]', fallback: 'from-[#0056D6] to-[#38768B]' },
  womens_empowerment: { bg: 'bg-[#B97E9C]/12', text: 'text-[#7A4E7A]', dot: 'bg-[#B97E9C]', fallback: 'from-[#B97E9C] to-[#7A4E7A]' },
};

function AnimatedBar({ pct, colorClass }: { pct: number; colorClass: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  return (
    <div ref={ref} className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
      <div
        className={`h-full rounded-full ${colorClass} transition-all duration-700 ease-out`}
        style={{ width: inView ? `${Math.min(pct, 100)}%` : '0%' }}
      />
    </div>
  );
}

function CirclePreviewCard({ circle }: { circle: any }) {
  const styles = CATEGORY_STYLES[circle.category] ?? {
    bg: 'bg-slate-100', text: 'text-slate-500', dot: 'bg-slate-400', fallback: 'from-slate-400 to-slate-500',
  };

  const completedMilestones = circle.milestones?.filter((m: any) => m.status === 'completed').length ?? 0;
  const totalMilestones = circle.milestones?.length ?? 0;
  const milestonePct = totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0;
  const fundPct = circle.fund
    ? Math.round((circle.fund.raisedAmount / circle.fund.targetAmount) * 100)
    : null;

  return (
    <Link href={`/circles/${circle.id}`} className="group block h-full">
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:-translate-y-2 transition-transform duration-300 h-full flex flex-col overflow-hidden">
        {/* Image header */}
        <div className="relative h-44 flex-shrink-0 overflow-hidden">
          {circle.imageUrl ? (
            <Image
              src={circle.imageUrl}
              alt={circle.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className={`w-full h-full bg-gradient-to-br ${styles.fallback} opacity-80`} />
          )}
          {/* Category chip overlaid on image */}
          <div className="absolute top-3 left-3">
            <span className={`inline-flex items-center gap-1.5 bg-white/90 backdrop-blur-sm ${styles.text} text-xs font-semibold px-3 py-1 rounded-full shadow-sm`}>
              <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`} />
              {circle.category.replace(/_/g, ' ')}
            </span>
          </div>
        </div>

        {/* Card body */}
        <div className="p-5 flex flex-col flex-1">
          <h3 className="text-base font-bold font-serif text-seva-charcoal mb-2 group-hover:text-[#0056D6] transition-colors line-clamp-2">
            {circle.title}
          </h3>
          <p className="text-seva-charcoal-soft text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
            {circle.description}
          </p>

          {/* Stats */}
          <div className="flex items-center gap-4 text-xs text-seva-charcoal/50 mb-4">
            <span className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" />
              {circle.memberCount ?? 0} members
            </span>
            {totalMilestones > 0 && (
              <span className="flex items-center gap-1.5">
                <Target className="h-3.5 w-3.5" />
                {completedMilestones}/{totalMilestones} milestones
              </span>
            )}
          </div>

          {/* Milestone progress bar */}
          {totalMilestones > 0 && (
            <div className="mb-2">
              <div className="flex justify-between text-xs text-seva-charcoal/40 mb-1">
                <span>Progress</span>
                <span>{milestonePct}%</span>
              </div>
              <AnimatedBar pct={milestonePct} colorClass="bg-gradient-to-r from-[#0056D6] to-[#38768B]" />
            </div>
          )}

          {/* Fund progress bar */}
          {fundPct !== null && (
            <div className="mt-2">
              <div className="flex justify-between text-xs text-seva-charcoal/40 mb-1">
                <span>Raised</span>
                <span>{fundPct}%</span>
              </div>
              <AnimatedBar pct={fundPct} colorClass="bg-gradient-to-r from-[#007D4F] to-[#38768B]" />
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}

export default function FeaturedCircles() {
  const { data: circles, isLoading } = useCircles({ limit: 4 });

  return (
    <section className="py-28 px-6 bg-seva-cream">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6"
        >
          <div>
            <p className="text-[#0056D6] font-semibold text-sm uppercase tracking-widest mb-4">Live Now</p>
            <h2 className="text-4xl md:text-5xl font-bold font-serif text-seva-charcoal leading-tight">
              Active Circles
            </h2>
            <p className="text-seva-charcoal-soft mt-3 text-lg">
              Real communities. Real action. Join one today.
            </p>
          </div>
          <Link
            href="/circles"
            className="inline-flex items-center gap-2 text-[#0056D6] font-semibold hover:gap-3 transition-all group"
          >
            View all circles
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-3xl border border-slate-100 overflow-hidden animate-pulse">
                <div className="h-44 bg-slate-100" />
                <div className="p-5 space-y-3">
                  <div className="h-5 bg-slate-100 rounded w-3/4" />
                  <div className="h-4 bg-slate-100 rounded w-full" />
                  <div className="h-4 bg-slate-100 rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        )}

        {circles && circles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {circles.map((circle, i) => (
              <motion.div
                key={circle.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <CirclePreviewCard circle={circle} />
              </motion.div>
            ))}
          </div>
        )}

        {!isLoading && (!circles || circles.length === 0) && (
          <div className="text-center py-20 border border-slate-200 rounded-3xl bg-white">
            <p className="text-seva-charcoal/40 mb-4">No active circles yet.</p>
            <Link href="/circles/create" className="text-[#0056D6] font-semibold hover:underline">
              Be the first to start one →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
