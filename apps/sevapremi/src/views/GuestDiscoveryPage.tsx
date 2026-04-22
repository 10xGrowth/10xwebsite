'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@platform/auth';
import { LocationPicker, getCategoryConfig } from '@platform/circles';
import { ArrowRight, ChevronLeft, MapPin, Sparkles, Users, X } from 'lucide-react';
import { useGuestIntent } from '@/hooks/use-guest-intent';
import { useCategories } from '@/hooks/use-categories';
import { useHomeDiscovery } from '@/hooks/use-home-discovery';
import { DiscoveryCarousel } from '@/components/discovery/DiscoveryCarousel';
import type { GuestIntentSector, GuestIntentCause } from '@/hooks/use-guest-intent';
import type { Sector, SubCause } from '@/hooks/use-categories';
import type { DiscoveryCircle, DiscoveryChangeleader, DiscoveryFeaturedMember, HomeDiscoveryResult } from '@/hooks/use-home-discovery';
import type { LocationPickerOption } from '@platform/circles';

// ── Sector emoji map ─────────────────────────────────────────────
export const SECTOR_EMOJI: Record<string, string> = {
  'environment':        '🌿',
  'education':          '📚',
  'health':             '❤️',
  'sanitation':         '💧',
  'womens-empowerment': '🌸',
  'rural-development':  '🌾',
};

// ── Stage 0: Category picker ─────────────────────────────────────

function SectorCard({ sector, onClick }: { sector: Sector; onClick: () => void }) {
  const emoji = SECTOR_EMOJI[sector.slug] ?? '🎯';
  const color = sector.color ?? '#FF9933';
  return (
    <button
      onClick={onClick}
      style={{ backgroundColor: `${color}12`, borderColor: `${color}35` }}
      className="group p-5 sm:p-6 rounded-2xl border text-left transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:shadow-sm"
    >
      <span className="text-3xl sm:text-4xl mb-3 sm:mb-4 block">{emoji}</span>
      <p className="font-bold text-seva-charcoal text-base sm:text-lg leading-tight">
        {sector.label}
      </p>
      {sector.labelHi && (
        <p
          className="text-[11px] text-slate-400 mt-0.5"
          style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
        >
          {sector.labelHi}
        </p>
      )}
      <p style={{ color }} className="text-xs font-semibold mt-3">
        {sector.circleCount > 0 ? `${sector.circleCount} circles` : 'Be the first'}{' '}
        <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
      </p>
    </button>
  );
}

function CategoryPickerStage({
  sectors,
  onSelect,
}: {
  sectors: Sector[];
  onSelect: (s: GuestIntentSector) => void;
}) {
  return (
    <section className="flex flex-col items-center px-4 pt-28 sm:pt-36 pb-16">
      <div className="w-full max-w-3xl">
        <div className="flex justify-center mb-6">
          <span className="inline-flex items-center gap-1.5 bg-orange-50 text-[#FF9933] text-xs font-semibold px-3 py-1.5 rounded-full border border-orange-100">
            <Sparkles size={12} /> Collective Action Platform
          </span>
        </div>

        <h1
          className="text-4xl sm:text-5xl font-bold text-seva-charcoal text-center leading-tight mb-4"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          What do you{' '}
          <span className="text-[#FF9933]">care about?</span>
        </h1>

        <p className="text-center text-seva-charcoal-soft text-base sm:text-lg mb-10 max-w-xl mx-auto">
          Pick a cause. We'll show you active Circles, Changeleaders, and ways to get
          involved — near you.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {sectors.map((s) => (
            <SectorCard
              key={s.id}
              sector={s}
              onClick={() =>
                onSelect({ id: s.id, slug: s.slug, label: s.label, color: s.color, icon: s.icon })
              }
            />
          ))}
        </div>

        <p className="text-center mt-8">
          <Link
            href="/circles"
            className="text-sm text-seva-charcoal-soft hover:text-seva-charcoal underline underline-offset-2 transition-colors"
          >
            Browse all circles without a filter →
          </Link>
        </p>
      </div>
    </section>
  );
}

function CategoryPickerSkeleton() {
  return (
    <section className="flex flex-col items-center px-4 pt-28 sm:pt-36 pb-16">
      <div className="w-full max-w-3xl">
        <div className="flex justify-center mb-6">
          <div className="h-7 w-48 bg-orange-50 rounded-full animate-pulse" />
        </div>
        <div className="h-12 w-72 bg-slate-100 rounded-xl mx-auto mb-4 animate-pulse" />
        <div className="h-5 w-56 bg-slate-100 rounded mx-auto mb-10 animate-pulse" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-36 bg-slate-100 rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Stage 1 card components ───────────────────────────────────────

function CircleCard({ c }: { c: DiscoveryCircle }) {
  const cat  = getCategoryConfig(c.category);
  const href = c.publicId ? `/circles/${c.publicId}` : '/circles';
  return (
    <Link
      href={href}
      className="flex flex-col h-full bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-md hover:border-slate-200 transition-all group"
    >
      <span
        className={`self-start inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full mb-3 ${cat.bgColor} ${cat.color}`}
      >
        <cat.icon size={12} />
        {cat.label}
      </span>
      <h3 className="font-semibold text-seva-charcoal group-hover:text-[#FF9933] transition-colors line-clamp-1 mb-1">
        {c.title}
      </h3>
      <p className="text-sm text-seva-charcoal-soft line-clamp-2 mb-3 flex-1">{c.description}</p>
      {(c.city || c.location) && (
        <p className="flex items-center gap-1 text-xs text-slate-400 mb-3">
          <MapPin size={11} />
          {c.city ?? c.location}
        </p>
      )}
      <div className="flex items-center justify-between pt-3 border-t border-slate-50 text-xs text-slate-400">
        <span className="flex items-center gap-1">
          <Users size={11} />
          {c.memberCount} members
        </span>
        <span>by {c.creatorName}</span>
      </div>
    </Link>
  );
}

function ChangeleaderCard({ cl }: { cl: DiscoveryChangeleader }) {
  return (
    <Link
      href="/changemakers"
      className="flex items-center gap-3 h-full bg-white rounded-2xl border border-slate-100 p-4 hover:shadow-md hover:border-slate-200 transition-all group"
    >
      {cl.avatar ? (
        <img
          src={cl.avatar}
          alt={cl.name}
          className="w-12 h-12 rounded-full object-cover flex-shrink-0"
        />
      ) : (
        <span className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-[#FF9933] font-bold text-lg flex-shrink-0">
          {cl.name[0]}
        </span>
      )}
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-seva-charcoal truncate group-hover:text-[#FF9933] transition-colors">
          {cl.name}
        </p>
        <p className="text-xs text-slate-400">
          {cl.circleCount} active {cl.circleCount === 1 ? 'circle' : 'circles'}
        </p>
      </div>
      <ArrowRight
        size={14}
        className="text-slate-300 group-hover:text-[#FF9933] transition-colors flex-shrink-0"
      />
    </Link>
  );
}

function FeaturedMemberCard({ m }: { m: DiscoveryFeaturedMember }) {
  return (
    <div className="flex items-start gap-3 h-full bg-white rounded-2xl border border-slate-100 p-4">
      {m.avatar ? (
        <img
          src={m.avatar}
          alt={m.name}
          className="w-11 h-11 rounded-full object-cover flex-shrink-0"
        />
      ) : (
        <span className="w-11 h-11 rounded-full bg-green-100 flex items-center justify-center text-[#138808] font-bold flex-shrink-0">
          {m.name[0]}
        </span>
      )}
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-seva-charcoal truncate">{m.name}</p>
        <p className="text-xs text-seva-charcoal-soft">{m.title}</p>
        {m.bio && <p className="text-xs text-slate-400 mt-1 line-clamp-2">{m.bio}</p>}
      </div>
    </div>
  );
}

function DiscoverySkeleton() {
  return (
    <div className="space-y-10">
      {[1, 2].map((n) => (
        <div key={n}>
          <div className="h-6 w-36 bg-slate-100 rounded-lg animate-pulse mb-4" />
          <div className="flex gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="flex-shrink-0 basis-full sm:basis-1/2 lg:basis-1/3 h-44 bg-white rounded-2xl border border-slate-100 animate-pulse"
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Stage 1: Exploring ────────────────────────────────────────────

interface ExploringStageProps {
  sector:           GuestIntentSector;
  sectorData:       Sector | undefined;
  cause:            GuestIntentCause | null;
  location:         LocationPickerOption | null;
  discovery:        HomeDiscoveryResult | undefined;
  discoveryLoading: boolean;
  onBack:           () => void;
  onCauseSelect:    (c: SubCause | null) => void;
  onLocationSelect: (l: LocationPickerOption | null) => void;
}

function ExploringStage({
  sector, sectorData, cause, location,
  discovery, discoveryLoading,
  onBack, onCauseSelect, onLocationSelect,
}: ExploringStageProps) {
  const emoji = SECTOR_EMOJI[sector.slug] ?? '🎯';
  const color = sector.color ?? '#FF9933';

  const fallbackLabel =
    !discovery || discovery.fallbackLevel === 'city'
      ? undefined
      : discovery.fallbackLevel === 'state'
        ? `Showing from ${location?.parentName ?? 'your state'}`
        : 'Showing from across India';

  const circlesTitle  = cause ? cause.label : sector.label;
  const circlesHref   = `/circles?categoryId=${cause?.id ?? sector.id}`;

  return (
    <div>

      {/* ── Filter bar ── */}
      <div className="pt-20 sm:pt-24 bg-seva-cream">
        <div className="px-4 sm:px-8 pt-5 pb-4 max-w-6xl mx-auto">

          {/* Breadcrumb: back + selected sector + optional sub-cause */}
          <div className="flex items-center gap-2 flex-wrap mb-5">
            <button
              onClick={onBack}
              className="flex items-center gap-1 text-sm text-slate-400 hover:text-seva-charcoal transition-colors"
            >
              <ChevronLeft size={14} />
              All causes
            </button>
            <span className="text-slate-200 text-sm">·</span>
            <span
              style={{ backgroundColor: `${color}15`, color, borderColor: `${color}30` }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1 rounded-full border"
            >
              {emoji} {sector.label}
            </span>
            {cause && (
              <>
                <span className="text-slate-300 text-sm">›</span>
                <span
                  style={{
                    backgroundColor: `${cause.color ?? color}15`,
                    color: cause.color ?? color,
                    borderColor: `${cause.color ?? color}30`,
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-medium px-2.5 py-1 rounded-full border"
                >
                  {cause.label}
                  <button
                    onClick={() => onCauseSelect(null)}
                    className="ml-0.5 opacity-60 hover:opacity-100 transition-opacity"
                    aria-label="Clear focus area"
                  >
                    <X size={10} />
                  </button>
                </span>
              </>
            )}
          </div>

          {/* Sub-causes + location in a responsive grid */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_280px] lg:grid-cols-[1fr_320px] gap-5 items-start">

            {/* Sub-causes */}
            {sectorData && sectorData.causes.length > 0 && (
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-2.5">
                  Focus area
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => onCauseSelect(null)}
                    className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-all ${
                      !cause
                        ? 'bg-seva-charcoal text-white border-seva-charcoal shadow-sm'
                        : 'bg-white text-seva-charcoal border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    All {sector.label}
                  </button>
                  {sectorData.causes.map((sc) => {
                    const isSelected = cause?.id === sc.id;
                    const scColor    = sc.color ?? color;
                    return (
                      <button
                        key={sc.id}
                        onClick={() => onCauseSelect(isSelected ? null : sc)}
                        style={isSelected ? { backgroundColor: scColor, borderColor: scColor } : {}}
                        className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border transition-all ${
                          isSelected
                            ? 'text-white shadow-sm'
                            : 'bg-white text-seva-charcoal border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {sc.label}
                        {sc.circleCount > 0 && (
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                              isSelected
                                ? 'bg-white/25 text-white'
                                : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            {sc.circleCount}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Location picker */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-2.5">
                Your city
              </p>
              <LocationPicker
                value={location}
                onSelect={onLocationSelect}
                placeholder="City, town, or pincode…"
              />
              {!location && (
                <p className="mt-1.5 text-[11px] text-slate-400 flex items-center gap-1">
                  <MapPin size={10} className="text-[#FF9933]" />
                  Add your city to see local circles
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="h-px bg-slate-100 mt-3" />
      </div>

      {/* ── Discovery content ── */}
      <div className="px-4 sm:px-8 py-8 max-w-6xl mx-auto">
        {discoveryLoading ? (
          <DiscoverySkeleton />
        ) : discovery ? (
          <div className="space-y-12">

            <DiscoveryCarousel
              title={`${circlesTitle} Circles${location ? ` near ${location.name}` : ''}`}
              items={discovery.circles}
              renderCard={(c) => <CircleCard c={c} />}
              itemBasis="sm:basis-1/2 lg:basis-1/3"
              fallback={fallbackLabel}
              viewAllHref={circlesHref}
              viewAllLabel="See all circles"
            />

            <DiscoveryCarousel
              title="Changeleaders"
              items={discovery.changeleaders}
              renderCard={(cl) => <ChangeleaderCard cl={cl} />}
              itemBasis="sm:basis-1/2 lg:basis-1/3"
              fallback={fallbackLabel}
              viewAllHref="/changemakers"
              viewAllLabel="Meet all changeleaders"
            />

            {discovery.volunteers.length > 0 && (
              <DiscoveryCarousel
                title="Featured Volunteers"
                items={discovery.volunteers}
                renderCard={(m) => <FeaturedMemberCard m={m} />}
                itemBasis="sm:basis-1/2 lg:basis-1/3"
              />
            )}

            {discovery.donors.length > 0 && (
              <DiscoveryCarousel
                title="Featured Donors"
                items={discovery.donors}
                renderCard={(m) => <FeaturedMemberCard m={m} />}
                itemBasis="sm:basis-1/2 lg:basis-1/3"
              />
            )}

            {(discovery.circles.length > 0 || discovery.changeleaders.length > 0) && (
              <div className="rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-100 px-6 py-8 text-center">
                <p className="font-bold text-seva-charcoal text-xl mb-2">
                  Ready to join {sector.label} circles?
                </p>
                <p className="text-sm text-seva-charcoal-soft mb-5 max-w-sm mx-auto">
                  Create a free account to join circles, track your impact, and connect with
                  changeleaders near you.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link
                    href="/signup"
                    className="inline-flex items-center justify-center gap-2 bg-[#FF9933] hover:bg-[#e8891e] text-white font-semibold px-6 py-2.5 rounded-xl shadow-md shadow-orange-200 transition-colors"
                  >
                    Join SevaPremi free <ArrowRight size={14} />
                  </Link>
                  <Link
                    href="/login"
                    className="inline-flex items-center justify-center gap-2 border border-slate-200 bg-white text-seva-charcoal font-medium px-5 py-2.5 rounded-xl hover:bg-slate-50 transition-colors text-sm"
                  >
                    Already a member? Sign in
                  </Link>
                </div>
              </div>
            )}

          </div>
        ) : (
          <div className="text-center py-16 text-seva-charcoal-soft">
            <p className="text-lg font-medium mb-2">No circles yet for {circlesTitle}</p>
            <p className="text-sm mb-6">Be the first to create one and start building momentum.</p>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 bg-[#FF9933] hover:bg-[#e8891e] text-white font-semibold px-5 py-2.5 rounded-xl transition-colors"
            >
              Create a circle <ArrowRight size={14} />
            </Link>
          </div>
        )}
      </div>

      {/* ── Footer signup nudge ── */}
      <section className="bg-[#138808] text-white py-10 px-4 text-center mt-4">
        <p className="text-sm font-medium text-green-200 mb-1">Be the change</p>
        <h2 className="text-xl font-bold mb-3">Personalised discovery is one step away</h2>
        <p className="text-green-100 text-sm max-w-md mx-auto mb-6">
          Create a free account to see trending Circles in your locality, follow Changeleaders you
          admire, and track the impact you create.
        </p>
        <Link
          href="/signup"
          className="inline-flex items-center gap-2 bg-white text-[#138808] font-semibold px-6 py-2.5 rounded-xl hover:bg-green-50 transition-colors"
        >
          Create free account <ArrowRight size={14} />
        </Link>
        <p className="mt-4 text-xs text-green-200">
          Already a member?{' '}
          <Link
            href="/login"
            className="underline underline-offset-2 hover:text-white transition-colors"
          >
            Sign in
          </Link>
        </p>
      </section>

    </div>
  );
}

// ── Main page component ───────────────────────────────────────────

export function GuestDiscoveryPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const {
    sector, cause, location,
    setSector, setCause, setLocation,
    hydrated, activeCategoryId,
  } = useGuestIntent();
  const { data: catData, isLoading: catsLoading } = useCategories();

  useEffect(() => {
    if (!loading && user) router.replace('/dashboard');
  }, [user, loading, router]);

  const selectedSectorData = catData?.sectors.find((s) => s.id === sector?.id);

  const { data: discovery, isLoading: discoveryLoading } = useHomeDiscovery(
    hydrated && sector ? activeCategoryId : undefined,
    hydrated ? location?.id : undefined,
  );

  return (
    <main className="min-h-screen bg-seva-cream">
      <AnimatePresence mode="wait" initial={false}>
        {!hydrated || catsLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <CategoryPickerSkeleton />
          </motion.div>
        ) : !sector ? (
          <motion.div
            key="picking"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
          >
            <CategoryPickerStage
              sectors={catData?.sectors ?? []}
              onSelect={setSector}
            />
          </motion.div>
        ) : (
          <motion.div
            key="exploring"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
          >
            <ExploringStage
              sector={sector}
              sectorData={selectedSectorData}
              cause={cause}
              location={location}
              discovery={discovery}
              discoveryLoading={discoveryLoading}
              onBack={() => setSector(null)}
              onCauseSelect={(sc) =>
                setCause(sc ? { id: sc.id, slug: sc.slug, label: sc.label, color: sc.color } : null)
              }
              onLocationSelect={setLocation}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
