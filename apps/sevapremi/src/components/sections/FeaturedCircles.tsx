'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import {
  ArrowRight, Users, Target, MapPin, Building2, Globe2,
  Droplets, TreePine, GraduationCap, HeartHandshake,
  UtensilsCrossed, UserCheck, Copy, Sparkles,
} from 'lucide-react';
import { useRef } from 'react';
import { useCircles } from '@platform/circles';

// ─── Category styles ──────────────────────────────────────────────────────────
const CATEGORY_STYLES: Record<string, { bg: string; text: string; dot: string; gradient: string }> = {
  environment:        { bg: 'bg-[#007D4F]/10', text: 'text-[#007D4F]',  dot: 'bg-[#007D4F]',  gradient: 'from-[#007D4F] to-[#38768B]' },
  health:             { bg: 'bg-[#D87E8C]/10', text: 'text-[#A0404A]',  dot: 'bg-[#D87E8C]',  gradient: 'from-[#D87E8C] to-[#B97E9C]' },
  education:          { bg: 'bg-[#C8A020]/12', text: 'text-[#8B6800]',  dot: 'bg-[#C8A020]',  gradient: 'from-[#C8A020] to-[#D4A827]' },
  sanitation:         { bg: 'bg-[#38768B]/10', text: 'text-[#38768B]',  dot: 'bg-[#38768B]',  gradient: 'from-[#38768B] to-[#0056D6]' },
  rural_development:  { bg: 'bg-[#0056D6]/08', text: 'text-[#0056D6]',  dot: 'bg-[#0056D6]',  gradient: 'from-[#0056D6] to-[#38768B]' },
  womens_empowerment: { bg: 'bg-[#7B4E8E]/10', text: 'text-[#7B4E8E]',  dot: 'bg-[#7B4E8E]',  gradient: 'from-[#7B4E8E] to-[#D87E8C]' },
};

// ─── Scope badge ──────────────────────────────────────────────────────────────
const SCOPE_CONFIG = {
  local:    { icon: MapPin,    label: 'Local',    color: '#007D4F', bg: 'rgba(0,125,79,0.08)' },
  national: { icon: Building2, label: 'National', color: '#0056D6', bg: 'rgba(0,86,214,0.08)' },
  global:   { icon: Globe2,    label: 'Global',   color: '#7B4E8E', bg: 'rgba(123,78,142,0.08)' },
};

// ─── Template data ────────────────────────────────────────────────────────────
const TEMPLATES = [
  {
    id: 'clean-water',
    title: 'Clean Water Access Drive',
    description:
      'Identify contaminated water sources, mobilize community volunteers, and coordinate with local authorities to restore safe drinking water for all.',
    category: 'environment',
    scope: 'local' as const,
    icon: Droplets,
    usedBy: 156,
    milestones: 5,
    volunteers: '15–30',
    accentColor: '#38768B',
    accentBg: 'rgba(56,118,139,0.08)',
  },
  {
    id: 'tree-plantation',
    title: 'Urban Forest Restoration',
    description:
      'Organize tree-planting drives in urban and peri-urban areas, track survival rates, and build a network of committed green champions.',
    category: 'environment',
    scope: 'local' as const,
    icon: TreePine,
    usedBy: 89,
    milestones: 4,
    volunteers: '20–50',
    accentColor: '#007D4F',
    accentBg: 'rgba(0,125,79,0.08)',
  },
  {
    id: 'digital-literacy',
    title: 'Digital Literacy for Rural Women',
    description:
      'Teach smartphone basics, internet safety, UPI banking, and government e-services to women who have never used a smartphone before.',
    category: 'education',
    scope: 'national' as const,
    icon: GraduationCap,
    usedBy: 43,
    milestones: 6,
    volunteers: '5–15',
    accentColor: '#C8A020',
    accentBg: 'rgba(200,160,32,0.08)',
  },
  {
    id: 'youth-mental-health',
    title: 'Youth Mental Wellness Circle',
    description:
      'Build peer support networks, run community workshops, and connect students with counsellors — addressing the silent mental health crisis head-on.',
    category: 'health',
    scope: 'local' as const,
    icon: HeartHandshake,
    usedBy: 211,
    milestones: 4,
    volunteers: '8–20',
    accentColor: '#D87E8C',
    accentBg: 'rgba(216,126,140,0.08)',
  },
  {
    id: 'zero-hunger',
    title: 'Zero Hunger Neighbourhood',
    description:
      'Coordinate surplus food from restaurants, events, and households to reliably reach homeless individuals and daily-wage workers before it is wasted.',
    category: 'health',
    scope: 'local' as const,
    icon: UtensilsCrossed,
    usedBy: 178,
    milestones: 3,
    volunteers: '10–25',
    accentColor: '#C8A020',
    accentBg: 'rgba(200,160,32,0.08)',
  },
  {
    id: 'senior-saathi',
    title: 'Senior Saathi Network',
    description:
      'Combat elderly isolation through regular home visits, digital help-desks, and an emergency support system built by neighbours who care.',
    category: 'womens_empowerment',
    scope: 'local' as const,
    icon: UserCheck,
    usedBy: 67,
    milestones: 5,
    volunteers: '8–15',
    accentColor: '#7B4E8E',
    accentBg: 'rgba(123,78,142,0.08)',
  },
];

// ─── Animated progress bar ────────────────────────────────────────────────────
function AnimatedBar({ pct, gradient }: { pct: number; gradient: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  return (
    <div ref={ref} className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
      <div
        className={`h-full rounded-full bg-gradient-to-r ${gradient} transition-all duration-700 ease-out`}
        style={{ width: inView ? `${Math.min(pct, 100)}%` : '0%' }}
      />
    </div>
  );
}

// ─── Active circle card ───────────────────────────────────────────────────────
function CircleCard({ circle, index }: { circle: any; index: number }) {
  const styles = CATEGORY_STYLES[circle.category] ?? {
    bg: 'bg-slate-100', text: 'text-slate-500', dot: 'bg-slate-400', gradient: 'from-slate-400 to-slate-500',
  };

  const completedMilestones = circle.milestones?.filter((m: any) => m.status === 'completed').length ?? 0;
  const totalMilestones = circle.milestones?.length ?? 0;
  const milestonePct = totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0;
  const fundPct = circle.fund
    ? Math.round((circle.fund.raisedAmount / circle.fund.targetAmount) * 100)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/circles/${circle.id}`} className="group block h-full">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:-translate-y-2 hover:shadow-xl hover:shadow-black/6 transition-all duration-300 h-full flex flex-col overflow-hidden">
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
              <div className={`w-full h-full bg-gradient-to-br ${styles.gradient} opacity-75`} />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            <div className="absolute top-3 left-3">
              <span className={`inline-flex items-center gap-1.5 bg-white/92 backdrop-blur-sm ${styles.text} text-xs font-semibold px-3 py-1 rounded-full shadow-sm`}>
                <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`} />
                {circle.category.replace(/_/g, ' ')}
              </span>
            </div>
          </div>

          {/* Body */}
          <div className="p-5 flex flex-col flex-1">
            <h3 className="text-base font-bold font-serif text-seva-charcoal mb-2 group-hover:text-[#0056D6] transition-colors line-clamp-2">
              {circle.title}
            </h3>
            <p className="text-seva-charcoal-soft text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
              {circle.description}
            </p>

            <div className="flex items-center gap-4 text-xs text-seva-charcoal/45 mb-4">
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

            {totalMilestones > 0 && (
              <div className="mb-2">
                <div className="flex justify-between text-xs text-seva-charcoal/35 mb-1">
                  <span>Progress</span><span>{milestonePct}%</span>
                </div>
                <AnimatedBar pct={milestonePct} gradient="from-[#0056D6] to-[#38768B]" />
              </div>
            )}

            {fundPct !== null && (
              <div className="mt-2">
                <div className="flex justify-between text-xs text-seva-charcoal/35 mb-1">
                  <span>Raised</span><span>{fundPct}%</span>
                </div>
                <AnimatedBar pct={fundPct} gradient="from-[#007D4F] to-[#38768B]" />
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// ─── Template card ────────────────────────────────────────────────────────────
function TemplateCard({ tpl, index }: { tpl: typeof TEMPLATES[number]; index: number }) {
  const ScopeIcon = SCOPE_CONFIG[tpl.scope].icon;
  const scopeColor = SCOPE_CONFIG[tpl.scope].color;
  const scopeBg = SCOPE_CONFIG[tpl.scope].bg;
  const Icon = tpl.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div className="relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:-translate-y-2 hover:shadow-xl hover:shadow-black/6 transition-all duration-300 overflow-hidden flex flex-col h-full">
        {/* Top accent bar */}
        <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${tpl.accentColor}, ${tpl.accentColor}88)` }} />

        <div className="p-6 flex flex-col flex-1">
          {/* Icon + scope badge row */}
          <div className="flex items-start justify-between mb-5">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ backgroundColor: tpl.accentBg }}
            >
              <Icon className="w-6 h-6" style={{ color: tpl.accentColor }} />
            </div>
            <span
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full border"
              style={{ backgroundColor: scopeBg, color: scopeColor, borderColor: `${scopeColor}28` }}
            >
              <ScopeIcon className="w-3 h-3" />
              {SCOPE_CONFIG[tpl.scope].label}
            </span>
          </div>

          {/* Title + desc */}
          <h3 className="text-base font-bold font-serif text-seva-charcoal mb-2 leading-snug group-hover:text-[#0056D6] transition-colors">
            {tpl.title}
          </h3>
          <p className="text-seva-charcoal-soft text-sm leading-relaxed mb-5 flex-1 line-clamp-3">
            {tpl.description}
          </p>

          {/* Mini stats */}
          <div className="flex items-center gap-3 mb-5 flex-wrap">
            <span className="inline-flex items-center gap-1 text-[11px] text-seva-charcoal/45 bg-slate-50 rounded-full px-2.5 py-1">
              <Copy className="w-3 h-3" />
              {tpl.usedBy} circles
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] text-seva-charcoal/45 bg-slate-50 rounded-full px-2.5 py-1">
              <Target className="w-3 h-3" />
              {tpl.milestones} milestones
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] text-seva-charcoal/45 bg-slate-50 rounded-full px-2.5 py-1">
              <Users className="w-3 h-3" />
              {tpl.volunteers} volunteers
            </span>
          </div>

          {/* Clone CTA */}
          <Link
            href={`/circles/create?template=${tpl.id}`}
            className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
            style={{
              color: tpl.accentColor,
              borderColor: `${tpl.accentColor}35`,
              backgroundColor: tpl.accentBg,
            }}
          >
            <Copy className="w-4 h-4" />
            Clone This Template
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Loading skeleton ─────────────────────────────────────────────────────────
function CircleSkeleton() {
  return (
    <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden animate-pulse">
      <div className="h-44 bg-slate-100" />
      <div className="p-5 space-y-3">
        <div className="h-5 bg-slate-100 rounded w-3/4" />
        <div className="h-4 bg-slate-100 rounded w-full" />
        <div className="h-4 bg-slate-100 rounded w-2/3" />
      </div>
    </div>
  );
}

// ─── Main section ─────────────────────────────────────────────────────────────
export default function FeaturedCircles() {
  const { data: circles, isLoading } = useCircles({ limit: 4 });

  return (
    <section className="bg-white">
      {/* ── Emotional banner ── */}
      <div className="relative overflow-hidden bg-seva-charcoal py-20 px-6">
        {/* Decorative blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full blur-[120px]" style={{ background: 'rgba(0,86,214,0.15)' }} />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full blur-[100px]" style={{ background: 'rgba(0,125,79,0.12)' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[140px]" style={{ background: 'rgba(123,78,142,0.08)' }} />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center justify-center gap-2 mb-5">
              <Sparkles className="w-4 h-4 text-[#C8A020]" />
              <span className="text-[#C8A020] text-xs font-semibold uppercase tracking-[0.2em]">Community Circles for Change</span>
              <Sparkles className="w-4 h-4 text-[#C8A020]" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold font-serif text-white leading-tight mb-5">
              Every great change begins<br className="hidden sm:block" /> with a Circle
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed">
              Problems don't wait. Neither do Circles. Right now, communities across India — and the world — are
              organizing, acting, and creating change on the issues that matter most.
            </p>
          </motion.div>

          {/* Local → National → Global progression */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-0 sm:gap-0"
          >
            {[
              { icon: MapPin, label: 'Local', sub: 'Neighbourhoods & villages', color: '#2ECC8E' },
              { icon: Building2, label: 'National', sub: 'State & nationwide drives', color: '#5B9EF8' },
              { icon: Globe2, label: 'Global', sub: 'Cross-border causes', color: '#C39AE8' },
            ].map(({ icon: Icon, label, sub, color }, i) => (
              <div key={label} className="flex items-center">
                <div className="flex flex-col items-center px-6 py-4">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center mb-2"
                    style={{ backgroundColor: `${color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                  <div className="text-white font-semibold text-sm">{label}</div>
                  <div className="text-slate-400 text-xs text-center mt-0.5">{sub}</div>
                </div>
                {i < 2 && (
                  <div className="hidden sm:flex items-center text-slate-600 px-1">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── Active Circles ── */}
      <div className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
          >
            <div>
              <span className="text-leaf-blue font-semibold text-xs uppercase tracking-[0.2em] mb-3 block">Live Now</span>
              <h2 className="text-3xl md:text-4xl font-bold font-serif text-seva-charcoal leading-tight">
                Active Circles
              </h2>
              <p className="text-seva-charcoal-soft mt-2 text-base">
                Real communities. Real action. Join one today.
              </p>
            </div>
            <Link
              href="/circles"
              className="inline-flex items-center gap-2 text-leaf-blue font-semibold text-sm hover:gap-3 transition-all group shrink-0"
            >
              View all circles
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {[...Array(4)].map((_, i) => <CircleSkeleton key={i} />)}
            </div>
          )}

          {circles && circles.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {circles.map((circle, i) => (
                <CircleCard key={circle.id} circle={circle} index={i} />
              ))}
            </div>
          )}

          {!isLoading && (!circles || circles.length === 0) && (
            <div className="text-center py-16 border border-slate-200 rounded-3xl bg-seva-cream">
              <p className="text-seva-charcoal/40 text-sm mb-4">No active circles yet. Be the first.</p>
              <Link href="/circles/create" className="text-leaf-blue font-semibold text-sm hover:underline">
                Start a Circle →
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* ── Divider ── */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 py-2">
          <div className="flex-1 h-px bg-slate-100" />
          <span className="text-seva-charcoal/30 text-xs font-medium uppercase tracking-widest whitespace-nowrap">
            Or start fresh with a proven template
          </span>
          <div className="flex-1 h-px bg-slate-100" />
        </div>
      </div>

      {/* ── Templates ── */}
      <div className="py-20 px-6 bg-[#F7F9FF]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-leaf-purple font-semibold text-xs uppercase tracking-[0.2em] mb-3 block">Templates</span>
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-seva-charcoal leading-tight mb-4">
              Clone a Template · Launch in Minutes
            </h2>
            <p className="text-seva-charcoal-soft text-base max-w-xl mx-auto">
              Proven circle frameworks built by experienced organisers. Clone one,
              adapt it to your community, and start making impact immediately.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TEMPLATES.map((tpl, i) => (
              <TemplateCard key={tpl.id} tpl={tpl} index={i} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-center mt-12"
          >
            <p className="text-seva-charcoal/40 text-sm mb-3">Don't see your cause?</p>
            <Link
              href="/circles/create"
              className="inline-flex items-center gap-2 text-leaf-blue font-semibold text-sm hover:gap-3 transition-all group"
            >
              Create a Circle from scratch
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
