'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Users, Target } from 'lucide-react';
import { useCircles } from '@platform/circles';

function CirclePreviewCard({ circle }: { circle: any }) {
  const categoryColors: Record<string, { bg: string; text: string; dot: string }> = {
    environment: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', dot: 'bg-emerald-400' },
    health: { bg: 'bg-rose-500/10', text: 'text-rose-400', dot: 'bg-rose-400' },
    education: { bg: 'bg-blue-500/10', text: 'text-blue-400', dot: 'bg-blue-400' },
    sanitation: { bg: 'bg-cyan-500/10', text: 'text-cyan-400', dot: 'bg-cyan-400' },
    rural_development: { bg: 'bg-amber-500/10', text: 'text-amber-400', dot: 'bg-amber-400' },
    womens_empowerment: { bg: 'bg-purple-500/10', text: 'text-purple-400', dot: 'bg-purple-400' },
  };

  const colors = categoryColors[circle.category] ?? { bg: 'bg-white/10', text: 'text-white/60', dot: 'bg-white/40' };
  const progress = circle.fund
    ? Math.round((circle.fund.raisedAmount / circle.fund.targetAmount) * 100)
    : null;
  const completedMilestones = circle.milestones?.filter((m: any) => m.status === 'completed').length ?? 0;
  const totalMilestones = circle.milestones?.length ?? 0;

  return (
    <Link href={`/circles/${circle.id}`} className="group block">
      <div className="bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-white/20 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
        {/* Category badge */}
        <div className={`inline-flex items-center gap-1.5 ${colors.bg} ${colors.text} text-xs font-semibold px-3 py-1 rounded-full mb-4 self-start`}>
          <div className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
          {circle.category.replace('_', ' ')}
        </div>

        <h3 className="text-lg font-bold font-heading text-white mb-2 group-hover:text-seva-accent transition-colors line-clamp-2">
          {circle.title}
        </h3>
        <p className="text-white/40 text-sm leading-relaxed mb-6 flex-1 line-clamp-3">
          {circle.description}
        </p>

        {/* Stats row */}
        <div className="flex items-center gap-4 text-xs text-white/40 mb-4">
          <span className="flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5" />
            {circle.members?.length ?? 0} members
          </span>
          {totalMilestones > 0 && (
            <span className="flex items-center gap-1.5">
              <Target className="h-3.5 w-3.5" />
              {completedMilestones}/{totalMilestones} milestones
            </span>
          )}
        </div>

        {/* Progress bar */}
        {totalMilestones > 0 && (
          <div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-seva-primary to-seva-accent rounded-full transition-all"
                style={{ width: `${Math.round((completedMilestones / totalMilestones) * 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Fund bar */}
        {progress !== null && (
          <div className="mt-3">
            <div className="flex justify-between text-xs text-white/30 mb-1">
              <span>Raised</span>
              <span>{progress}%</span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-seva-secondary to-teal-400 rounded-full"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}

export default function FeaturedCircles() {
  const { data: circles, isLoading } = useCircles({ limit: 4 });

  return (
    <section className="py-28 px-6 bg-[#080810]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6"
        >
          <div>
            <p className="text-seva-primary font-semibold text-sm uppercase tracking-widest mb-4">Live Now</p>
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-white leading-tight">
              Active Circles
            </h2>
            <p className="text-white/40 mt-3 text-lg">
              Real communities. Real action. Join one today.
            </p>
          </div>
          <Link
            href="/circles"
            className="inline-flex items-center gap-2 text-seva-primary font-semibold hover:gap-3 transition-all group"
          >
            View all circles
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 animate-pulse">
                <div className="h-5 bg-white/10 rounded-full w-24 mb-4" />
                <div className="h-6 bg-white/10 rounded w-3/4 mb-2" />
                <div className="h-4 bg-white/10 rounded w-full mb-1" />
                <div className="h-4 bg-white/10 rounded w-2/3" />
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
          <div className="text-center py-20 border border-white/10 rounded-2xl">
            <p className="text-white/30 mb-4">No active circles yet.</p>
            <Link href="/circles/create" className="text-seva-primary font-semibold hover:underline">
              Be the first to start one →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
