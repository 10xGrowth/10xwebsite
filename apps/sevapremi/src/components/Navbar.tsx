'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { X, MapPin, ChevronDown, Check, Settings } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { getVisibleNavLinks, useAppConfig } from '@platform/config';
import { UserMenu, useAuth, useUserProfiles, TYPE_COLORS, useUserCategories, ProfileSwitcher } from '@platform/auth';
import { useNotifications } from '@platform/community';
import { useFeaturedLocations } from '@platform/circles';
import type { FeaturedLocation } from '@platform/circles';
import { useGuestIntent } from '@/hooks/use-guest-intent';

const TIER_ORDER = ['Metro Cities', 'Cities', 'Towns', 'Villages'];

const CHANGEMAKER_ROLES = [
  { label: 'ChangeLeader',      slug: 'change-leader' },
  { label: 'Volunteer',         slug: 'volunteer' },
  { label: 'Donor',             slug: 'donor' },
  { label: 'Expert',            slug: 'expert' },
  { label: 'Innovator',         slug: 'innovator' },
  { label: 'NGO Founder',       slug: 'ngo-founder' },
  { label: 'NGO Staff',         slug: 'ngo-staff' },
  { label: 'SevaPremi Member',  slug: 'sevapremi-member' },
] as const;

interface SavedLocation {
  label: string;
  locationId: string | null;
  locationName: string | null;
  stateId: string | null;
}

const LOCATION_LABEL_ICONS: Record<string, string> = {
  Home: '🏠', Work: '💼', Village: '🏘️', Other: '📍',
};

const SECTOR_EMOJI: Record<string, string> = {
  'environment':        '🌿',
  'education':          '📚',
  'health':             '❤️',
  'sanitation':         '💧',
  'womens-empowerment': '🌸',
  'rural-development':  '🌾',
};
function getLocIcon(label: string) {
  return LOCATION_LABEL_ICONS[label] ?? '📍';
}

function SevaPremiLogo({ name }: { name: string }) {
  return (
    <Link href="/" className="flex items-baseline gap-1 group">
      <span
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '24px',
          fontWeight: 700,
          color: '#FF9933',
          letterSpacing: '-0.01em',
          lineHeight: 1,
          WebkitFontSmoothing: 'antialiased',
        }}
        className="transition-opacity group-hover:opacity-80"
      >
        {name}
      </span>
      <span
        style={{
          fontFamily: "'Noto Sans Devanagari', sans-serif",
          fontSize: '17px',
          fontWeight: 600,
          color: '#138808',
          lineHeight: 1,
          WebkitFontSmoothing: 'antialiased',
        }}
        className="transition-opacity group-hover:opacity-80"
      >
        सेवाप्रेमी
      </span>
    </Link>
  );
}

function GuestIntentBadge() {
  const { sector, location, clearIntent, hydrated } = useGuestIntent();
  if (!hydrated || !sector) return null;
  const emoji = SECTOR_EMOJI[sector.slug] ?? '🎯';
  const color = sector.color ?? '#FF9933';
  return (
    <div
      style={{ backgroundColor: `${color}12`, borderColor: `${color}35` }}
      className="hidden md:flex items-center gap-1.5 text-xs font-medium rounded-lg px-2.5 py-1.5 border"
    >
      <span>{emoji}</span>
      <span style={{ color }} className="max-w-[80px] truncate font-semibold">
        {sector.label}
      </span>
      {location && (
        <>
          <span className="text-slate-300">·</span>
          <MapPin size={10} className="text-[#FF9933] shrink-0" />
          <span className="text-seva-charcoal max-w-[70px] truncate">{location.name}</span>
        </>
      )}
      <button
        onClick={clearIntent}
        className="ml-0.5 text-slate-400 hover:text-seva-charcoal transition-colors"
        aria-label="Clear intent"
      >
        <X size={11} />
      </button>
    </div>
  );
}

function GuestIntentMobileSection({ onClose }: { onClose: () => void }) {
  const { sector, location, clearIntent, hydrated } = useGuestIntent();
  if (!hydrated || !sector) return null;
  const emoji = SECTOR_EMOJI[sector.slug] ?? '🎯';
  const color = sector.color ?? '#FF9933';
  return (
    <div className="px-6 py-4 border-b border-slate-50">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
        My Cause
      </p>
      <div className="flex items-center gap-2 flex-wrap">
        <span
          style={{ backgroundColor: `${color}15`, color, borderColor: `${color}30` }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-full border"
        >
          {emoji} {sector.label}
        </span>
        {location && (
          <span className="inline-flex items-center gap-1 text-sm text-seva-charcoal">
            <MapPin size={12} className="text-[#FF9933]" />
            {location.name}
          </span>
        )}
      </div>
      <div className="flex items-center gap-3 mt-2.5">
        <Link
          href="/"
          onClick={onClose}
          className="text-xs text-[#FF9933] hover:underline font-medium"
        >
          Change cause →
        </Link>
        <button
          onClick={() => { clearIntent(); onClose(); }}
          className="text-xs text-slate-400 hover:text-seva-charcoal transition-colors"
        >
          Clear
        </button>
      </div>
    </div>
  );
}

const Navbar = () => {
  const appConfig = useAppConfig();
  const { user } = useAuth();
  const { activeProfile, updateProfile } = useUserProfiles();
  const { name } = appConfig;
  const pathname = usePathname();
  const router = useRouter();
  const { unreadCount } = useNotifications();

  const meta = activeProfile?.metadata as Record<string, unknown> | null;
  const activeProfileType    = activeProfile?.profile_type?.slug ?? '';
  const activeProfileLocation = meta?.locationName as string | undefined;
  const savedLocations = (meta?.savedLocations as SavedLocation[] | undefined) ?? [];
  const activeCauseIds = (meta?.causes as string[] | undefined) ?? [];
  const defaultCauseId = meta?.defaultCauseId as string | undefined;

  const { categories: userCategories } = useUserCategories(activeCauseIds);
  const defaultCause = defaultCauseId
    ? userCategories.find(c => c.id === defaultCauseId)
    : userCategories[0];

  const [scrolled, setScrolled]                   = useState(false);
  const [mobileOpen, setMobileOpen]               = useState(false);
  const [locationOpen, setLocationOpen]           = useState(false);
  const [causeOpen, setCauseOpen]                 = useState(false);
  const [selectedLocation, setSelectedLocation]   = useState('India');
  const [changemakerOpen, setChangemakerOpen]     = useState(false);
  const [mobileChangemakerOpen, setMobileChangemakerOpen] = useState(false);

  // Sync location pill with active profile's locality
  useEffect(() => {
    if (activeProfileLocation) setSelectedLocation(activeProfileLocation);
  }, [activeProfileLocation]);

  const { data: featuredGroups = {} } = useFeaturedLocations();

  const locationRef    = useRef<HTMLDivElement>(null);
  const changemakerRef = useRef<HTMLDivElement>(null);
  const causeRef       = useRef<HTMLDivElement>(null);

  const isHome = pathname === '/';
  const shouldShowSolid = scrolled || !isHome;

  const navLinks = [
    ...getVisibleNavLinks(appConfig).map((link) => ({ name: link.label, href: link.href })),
    ...(!user ? [{ name: 'Join', href: '/login' }] : []),
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (locationRef.current && !locationRef.current.contains(e.target as Node)) setLocationOpen(false);
      if (changemakerRef.current && !changemakerRef.current.contains(e.target as Node)) setChangemakerOpen(false);
      if (causeRef.current && !causeRef.current.contains(e.target as Node)) setCauseOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSelectSavedLocation = async (loc: SavedLocation) => {
    if (!loc.locationName) return;
    setSelectedLocation(loc.locationName);
    setLocationOpen(false);
    if (activeProfile) {
      await updateProfile(activeProfile.id, {
        metadata: {
          ...meta,
          locationId: loc.locationId,
          locationName: loc.locationName,
          stateId: loc.stateId,
        },
      });
    }
  };

  const handleSetDefaultCause = async (causeId: string) => {
    setCauseOpen(false);
    if (!activeProfile) return;
    await updateProfile(activeProfile.id, {
      metadata: { ...meta, defaultCauseId: causeId },
    });
  };

  const isChangemakerActive = pathname === '/changemakers' || pathname?.startsWith('/changemakers/');

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out
          ${shouldShowSolid
            ? 'py-3 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm'
            : 'py-5 bg-white/70 backdrop-blur-md'}
        `}
      >
        <div className="w-full px-4 sm:px-8 flex items-center justify-between">

          {/* ── Left: Logo + Location + Cause dropdowns ── */}
          <div className="flex items-center gap-2">
            <SevaPremiLogo name={name} />

            {/* Location pill — desktop only */}
            <div ref={locationRef} className="relative hidden md:block">
              <button
                onClick={() => setLocationOpen((v) => !v)}
                className="flex items-center gap-1 text-xs font-medium text-seva-charcoal-soft hover:text-seva-charcoal transition-colors border border-slate-200 hover:border-slate-300 rounded-lg px-2.5 py-1.5 bg-white/60 hover:bg-white/90"
              >
                <MapPin size={11} className="text-[#FF9933] shrink-0" />
                <span className="max-w-[100px] truncate">{selectedLocation}</span>
                <ChevronDown size={11} className={`shrink-0 transition-transform duration-200 ${locationOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {locationOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-[100]"
                  >
                    {/* Saved locations for authenticated users */}
                    {user && savedLocations.length > 0 && (
                      <div className="px-3 pt-3 pb-2 border-b border-slate-100">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 px-1 mb-1.5">My Locations</p>
                        {savedLocations.map((loc, i) => (
                          <button
                            key={i}
                            onClick={() => handleSelectSavedLocation(loc)}
                            className={`w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                              selectedLocation === loc.locationName
                                ? 'bg-orange-50 text-[#FF9933] font-medium'
                                : 'text-seva-charcoal hover:bg-slate-50'
                            }`}
                          >
                            <span className="text-base leading-none">{getLocIcon(loc.label)}</span>
                            <span className="flex-1">{loc.label}</span>
                            {loc.locationName && (
                              <span className="text-[11px] text-slate-400">({loc.locationName})</span>
                            )}
                            {selectedLocation === loc.locationName && (
                              <Check size={12} className="text-[#FF9933] shrink-0" />
                            )}
                          </button>
                        ))}
                        <Link
                          href="/dashboard/settings"
                          onClick={() => setLocationOpen(false)}
                          className="flex items-center gap-1 px-3 py-1.5 text-[11px] text-slate-400 hover:text-leaf-blue transition-colors"
                        >
                          <Settings size={10} />
                          Manage locations
                        </Link>
                      </div>
                    )}

                    {/* All India */}
                    <div className="px-3 pt-3 pb-2 border-b border-slate-50">
                      <button
                        onClick={() => { setSelectedLocation('India'); setLocationOpen(false); router.push('/'); }}
                        className={`w-full text-left px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                          selectedLocation === 'India'
                            ? 'bg-orange-50 text-[#FF9933]'
                            : 'text-seva-charcoal hover:bg-slate-50'
                        }`}
                      >
                        🇮🇳 All India
                      </button>
                    </div>

                    {/* Featured locations */}
                    <div className="max-h-56 overflow-y-auto px-3 py-3 space-y-4">
                      {(Object.keys(featuredGroups).length === 0
                        ? TIER_ORDER.map(t => [t, []] as [string, FeaturedLocation[]])
                        : TIER_ORDER.filter(t => featuredGroups[t]?.length).map(t => [t, featuredGroups[t]] as [string, FeaturedLocation[]])
                      ).map(([group, places]) => (
                        <div key={group}>
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 px-1 mb-2">{group}</p>
                          <div className="flex flex-wrap gap-1.5">
                            {(places as FeaturedLocation[]).map((loc) => (
                              <button
                                key={loc.id}
                                onClick={() => { setSelectedLocation(loc.name); setLocationOpen(false); router.push(`/locality/${loc.slug}`); }}
                                className={`text-xs px-2.5 py-1 rounded-full transition-colors ${
                                  selectedLocation === loc.name
                                    ? 'bg-[#FF9933] text-white font-medium'
                                    : 'bg-slate-50 text-seva-charcoal hover:bg-orange-50 hover:text-[#FF9933]'
                                }`}
                              >
                                {loc.name}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="px-3 py-2 border-t border-slate-50 text-center">
                      <span className="text-[10px] text-slate-400">
                        {Object.values(featuredGroups).flat().length || '50'} locations across India
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Guest intent badge — desktop only, non-authenticated */}
            {!user && <GuestIntentBadge />}

            {/* Cause pill — desktop only, authenticated users with causes */}
            {user && activeCauseIds.length > 0 && (
              <div ref={causeRef} className="relative hidden md:block">
                <button
                  onClick={() => setCauseOpen((v) => !v)}
                  className="flex items-center gap-1.5 text-xs font-medium text-seva-charcoal-soft hover:text-seva-charcoal transition-colors border border-slate-200 hover:border-slate-300 rounded-lg px-2.5 py-1.5 bg-white/60 hover:bg-white/90"
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: defaultCause?.color ?? '#FF9933' }}
                  />
                  <span className="max-w-[90px] truncate">{defaultCause?.label ?? 'Causes'}</span>
                  <ChevronDown size={11} className={`shrink-0 transition-transform duration-200 ${causeOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {causeOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-[100]"
                    >
                      <div className="px-3 pt-3 pb-1">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2">My Causes</p>
                        <div className="space-y-0.5">
                          {userCategories.map(cat => {
                            const isActive = (defaultCause?.id ?? userCategories[0]?.id) === cat.id;
                            return (
                              <button
                                key={cat.id}
                                onClick={() => handleSetDefaultCause(cat.id)}
                                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors text-left ${
                                  isActive
                                    ? 'bg-orange-50 text-[#FF9933] font-medium'
                                    : 'text-seva-charcoal hover:bg-slate-50'
                                }`}
                              >
                                <span
                                  className="w-2 h-2 rounded-full shrink-0"
                                  style={{ backgroundColor: cat.color ?? '#888' }}
                                />
                                <span className="flex-1">{cat.label}</span>
                                {isActive && <Check size={12} className="text-[#FF9933] shrink-0" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                      <div className="px-3 py-2 border-t border-slate-50">
                        <Link
                          href="/dashboard/settings"
                          onClick={() => setCauseOpen(false)}
                          className="text-[11px] text-leaf-blue hover:text-[#0047B8] transition-colors font-medium"
                        >
                          Edit my causes →
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* ── Right: Nav links (desktop) ── */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              if (link.name === 'Changemakers') {
                return (
                  <div key="changemakers" ref={changemakerRef} className="relative">
                    <button
                      onClick={() => setChangemakerOpen((v) => !v)}
                      className={`flex items-center gap-1 text-sm font-medium transition-colors duration-300 relative py-1
                        ${isChangemakerActive
                          ? 'text-seva-charcoal'
                          : 'text-seva-charcoal-soft hover:text-seva-charcoal'}
                      `}
                    >
                      Changemakers
                      <ChevronDown size={13} className={`shrink-0 transition-transform duration-200 ${changemakerOpen ? 'rotate-180' : ''}`} />
                      {isChangemakerActive && (
                        <motion.div layoutId="activeNavSeva" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-leaf-blue rounded-full" />
                      )}
                    </button>

                    <AnimatePresence>
                      {changemakerOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -6, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.97 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-[100]"
                        >
                          <div className="py-2">
                            {CHANGEMAKER_ROLES.map((role) => (
                              <Link
                                key={role.slug}
                                href={`/changemakers?type=${role.slug}`}
                                onClick={() => setChangemakerOpen(false)}
                                className="block px-4 py-2 text-sm text-seva-charcoal hover:bg-orange-50 hover:text-[#FF9933] transition-colors"
                              >
                                {role.label}
                              </Link>
                            ))}
                            <div className="my-1 border-t border-slate-100" />
                            <Link
                              href="/changemakers"
                              onClick={() => setChangemakerOpen(false)}
                              className="block px-4 py-2 text-sm text-leaf-blue hover:bg-blue-50 transition-colors font-medium"
                            >
                              Self-Interview
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              const isActive = link.href === '/'
                ? pathname === '/'
                : pathname === link.href || pathname?.startsWith(link.href + '/');

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-300 relative py-1
                    ${link.name === 'Join'
                      ? 'bg-leaf-blue text-white px-5 py-2 rounded-xl hover:bg-[#0047B8] shadow-lg shadow-leaf-blue/20'
                      : isActive
                        ? 'text-seva-charcoal'
                        : 'text-seva-charcoal-soft hover:text-seva-charcoal'}
                  `}
                >
                  {link.name}
                  {isActive && link.name !== 'Join' && (
                    <motion.div layoutId="activeNavSeva" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-leaf-blue rounded-full" />
                  )}
                </Link>
              );
            })}
            {user && (
              <ProfileSwitcher className="hidden lg:block" />
            )}
            {user && (
              <UserMenu unreadCount={unreadCount} showNotifications={true} />
            )}
          </div>

          {/* ── Right: Mobile hamburger ── */}
          <div className="md:hidden flex items-center gap-2">
            {user && (
              <div className="relative z-[60]">
                <UserMenu unreadCount={unreadCount} showNotifications={true} />
              </div>
            )}
            <button
              className="text-seva-charcoal-soft p-2 relative z-[60]"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[60] bg-seva-charcoal/20 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 z-[70] h-full w-72 bg-white border-l border-slate-200 shadow-2xl overflow-y-auto"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
                <SevaPremiLogo name={name} />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="text-seva-charcoal-soft hover:text-seva-charcoal transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile: guest intent context */}
              {!user && <GuestIntentMobileSection onClose={() => setMobileOpen(false)} />}

              {/* Mobile: saved locations */}
              {user && savedLocations.length > 0 && (
                <div className="px-6 py-4 border-b border-slate-50">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2">My Locations</p>
                  <div className="space-y-1">
                    {savedLocations.map((loc, i) => (
                      <button
                        key={i}
                        onClick={() => { handleSelectSavedLocation(loc); setMobileOpen(false); }}
                        className={`w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedLocation === loc.locationName
                            ? 'bg-orange-50 text-[#FF9933] font-medium'
                            : 'text-seva-charcoal hover:bg-slate-50'
                        }`}
                      >
                        <span>{getLocIcon(loc.label)}</span>
                        <span className="flex-1">{loc.label}</span>
                        {loc.locationName && <span className="text-[11px] text-slate-400">({loc.locationName})</span>}
                        {selectedLocation === loc.locationName && <Check size={12} className="text-[#FF9933]" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Mobile: cause switcher */}
              {user && userCategories.length > 0 && (
                <div className="px-6 py-4 border-b border-slate-50">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2">My Causes</p>
                  <div className="flex flex-wrap gap-1.5">
                    {userCategories.map(cat => {
                      const isActive = (defaultCause?.id ?? userCategories[0]?.id) === cat.id;
                      return (
                        <button
                          key={cat.id}
                          onClick={() => { handleSetDefaultCause(cat.id); }}
                          className={`flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-full transition-colors border ${
                            isActive
                              ? 'bg-orange-50 text-[#FF9933] border-orange-200 font-medium'
                              : 'bg-slate-50 text-seva-charcoal border-slate-200 hover:bg-orange-50 hover:text-[#FF9933]'
                          }`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: cat.color ?? '#888' }} />
                          {cat.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Mobile location picker (featured) */}
              <div className="px-6 py-4 border-b border-slate-50">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2">Browse Locations</p>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => { setSelectedLocation('India'); setMobileOpen(false); router.push('/'); }}
                    className={`text-xs px-2.5 py-1 rounded-full transition-colors ${
                      selectedLocation === 'India' ? 'bg-[#FF9933] text-white font-medium' : 'bg-slate-50 text-seva-charcoal'
                    }`}
                  >
                    🇮🇳 All India
                  </button>
                  {Object.values(featuredGroups).flat().map((loc: FeaturedLocation) => (
                    <button
                      key={loc.id}
                      onClick={() => { setSelectedLocation(loc.name); setMobileOpen(false); router.push(`/locality/${loc.slug}`); }}
                      className={`text-xs px-2.5 py-1 rounded-full transition-colors ${
                        selectedLocation === loc.name
                          ? 'bg-[#FF9933] text-white font-medium'
                          : 'bg-slate-50 text-seva-charcoal hover:bg-orange-50 hover:text-[#FF9933]'
                      }`}
                    >
                      {loc.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile nav links */}
              <div className="flex flex-col gap-1 px-6 pt-4">
                {navLinks.map((link) => {
                  if (link.name === 'Changemakers') {
                    return (
                      <div key="changemakers-mobile">
                        <button
                          onClick={() => setMobileChangemakerOpen((v) => !v)}
                          className={`w-full flex items-center justify-between text-lg font-medium rounded-xl px-4 py-3 transition-all duration-200 ${
                            isChangemakerActive
                              ? 'text-seva-charcoal bg-leaf-blue/8'
                              : 'text-seva-charcoal-soft hover:text-seva-charcoal hover:bg-slate-50'
                          }`}
                        >
                          Changemakers
                          <ChevronDown size={16} className={`transition-transform duration-200 ${mobileChangemakerOpen ? 'rotate-180' : ''}`} />
                        </button>
                        <AnimatePresence>
                          {mobileChangemakerOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="pl-4 pb-2 space-y-0.5">
                                {CHANGEMAKER_ROLES.map((role) => (
                                  <Link
                                    key={role.slug}
                                    href={`/changemakers?type=${role.slug}`}
                                    onClick={() => setMobileOpen(false)}
                                    className="block px-4 py-2 text-sm text-seva-charcoal-soft hover:text-seva-charcoal hover:bg-slate-50 rounded-lg transition-colors"
                                  >
                                    {role.label}
                                  </Link>
                                ))}
                                <div className="my-1 border-t border-slate-100" />
                                <Link
                                  href="/changemakers"
                                  onClick={() => setMobileOpen(false)}
                                  className="block px-4 py-2 text-sm text-leaf-blue font-medium hover:bg-blue-50 rounded-lg transition-colors"
                                >
                                  Self-Interview
                                </Link>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  const isActive = link.href === '/'
                    ? pathname === '/'
                    : pathname === link.href || pathname?.startsWith(link.href + '/');
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`text-lg font-medium rounded-xl px-4 py-3 transition-all duration-200 ${
                        isActive
                          ? 'text-seva-charcoal bg-leaf-blue/8'
                          : 'text-seva-charcoal-soft hover:text-seva-charcoal hover:bg-slate-50'
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
