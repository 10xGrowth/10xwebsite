'use client';

import { useState, useEffect } from "react";
import { supabase } from "./supabase";
import { Button } from "@platform/ui/components/button";
import { Input } from "@platform/ui/components/input";
import { Label } from "@platform/ui/components/label";
import { useToast } from "@platform/ui";
import { useAuth } from "./use-auth";
import { useAppConfig } from "@platform/config";
import { getBillingRules } from "./constants";
import {
  Loader2, CheckCircle2, ChevronRight, ChevronLeft,
  Heart, HandCoins, Rocket, Building2, Lightbulb,
  MapPin, Clock, Target, Search, X,
  Leaf, BookOpen, Droplets, Users, Home, Waves, TreePine, Sprout,
  Sun, Wind, Recycle, GraduationCap, Baby, ShieldCheck, Stethoscope,
  Brain, Accessibility, Utensils, Dumbbell, Zap, Globe, Mountain,
  Fish, Bird, FlameKindling, Hammer, Scale, HandHeart, Landmark,
  Wheat, Truck, Wifi, Star,
} from "lucide-react";
import { cn } from "@platform/ui";

// ─── Icon map ────────────────────────────────────────────────────────────────

const LUCIDE_ICON_MAP: Record<string, React.ElementType> = {
  Leaf, BookOpen, Heart, Droplets, Users, Home, Waves, TreePine, Sprout, Sun,
  Wind, Recycle, GraduationCap, Baby, ShieldCheck, Stethoscope, Brain,
  Accessibility, Utensils, Dumbbell, Zap, Globe, Mountain, Fish, Bird,
  FlameKindling, Hammer, Scale, HandHeart, Landmark, Wheat, Truck, Wifi,
  Lightbulb, Building2, Rocket, Star,
};

// ─── Types ───────────────────────────────────────────────────────────────────

type WizardStep = 'role' | 'causes' | 'location' | 'details';

interface ProfileTypeCard {
  slug: string;
  label: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

interface Category { id: string; slug: string; label: string; icon: string | null; color: string | null; }
interface LocationRow { id: string; slug: string; name: string; }

export interface WizardState {
  roleSlug: string;
  roleLabel: string;
  selectedCauses: string[];
  stateId: string;
  stateName: string;
  cityId: string;
  cityName: string;
  locationLabel: string;
  availableHours: string;
  skills: string;
  budgetRange: string;
  orgName: string;
  stage: string;
  registrationNumber: string;
  innovationArea: string;
}

const EMPTY_STATE: WizardState = {
  roleSlug: '', roleLabel: '', selectedCauses: [],
  stateId: '', stateName: '', cityId: '', cityName: '', locationLabel: 'Home',
  availableHours: '', skills: '', budgetRange: '',
  orgName: '', stage: '', registrationNumber: '', innovationArea: '',
};

const LOCATION_LABEL_PRESETS = ['Home', 'Work', 'Village', 'Other'] as const;
const LOCATION_LABEL_ICONS: Record<string, string> = {
  Home: '🏠', Work: '💼', Village: '🏘️', Other: '📍',
};

// ─── Role cards ──────────────────────────────────────────────────────────────

const ALL_ROLE_CARDS: ProfileTypeCard[] = [
  { slug: 'volunteer',   label: 'Volunteer',          description: 'Give your time and skills to causes you care about',      icon: Heart,      color: 'bg-green-50 border-green-200 text-green-700' },
  { slug: 'donor',       label: 'Donor',               description: 'Fund causes and track the impact of your contributions',   icon: HandCoins,  color: 'bg-rose-50 border-rose-200 text-rose-700' },
  { slug: 'startup',     label: 'Startup Founder',     description: 'Build solutions for social problems and scale impact',     icon: Rocket,     color: 'bg-purple-50 border-purple-200 text-purple-700' },
  { slug: 'ngo-founder', label: 'NGO / Organisation',  description: 'Lead initiatives and coordinate volunteers at scale',      icon: Building2,  color: 'bg-teal-50 border-teal-200 text-teal-700' },
  { slug: 'innovator',   label: 'Innovator',           description: 'Develop ideas and technologies that create real change',   icon: Lightbulb,  color: 'bg-amber-50 border-amber-200 text-amber-700' },
];

const AVAILABLE_HOURS_OPTIONS = [
  { value: '<2',   label: 'Less than 2 hrs/week' },
  { value: '2-5',  label: '2–5 hrs/week' },
  { value: '5-10', label: '5–10 hrs/week' },
  { value: '10+',  label: '10+ hrs/week' },
];

const BUDGET_OPTIONS = [
  { value: '<1000',       label: 'Up to ₹1,000' },
  { value: '1000-10000',  label: '₹1,000 – ₹10,000' },
  { value: '10000-100000',label: '₹10,000 – ₹1 lakh' },
  { value: '100000+',     label: '₹1 lakh+' },
];

const STAGE_OPTIONS = [
  { value: 'idea',   label: 'Idea stage' },
  { value: 'mvp',    label: 'MVP / Prototype' },
  { value: 'growth', label: 'Growing' },
  { value: 'scale',  label: 'Scaling' },
];

const INNOVATION_AREAS = [
  { value: 'clean-energy',   label: 'Clean Energy' },
  { value: 'education-tech', label: 'Education Tech' },
  { value: 'health-tech',    label: 'Health Tech' },
  { value: 'agri-tech',      label: 'Agri Tech' },
  { value: 'fintech',        label: 'Fintech for Good' },
  { value: 'other',          label: 'Other' },
];

function stepLabel(step: WizardStep) {
  return { role: 'Your Role', causes: 'Your Causes', location: 'Your Location', details: 'Your Details' }[step];
}

// ─── SearchablePicker ────────────────────────────────────────────────────────

function SearchablePicker({
  items, value, placeholder, searchPlaceholder, loading, onSelect, onClear,
}: {
  items: LocationRow[]; value: string; placeholder: string;
  searchPlaceholder: string; loading: boolean;
  onSelect: (id: string, name: string) => void; onClear?: () => void;
}) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const filtered = query.trim() ? items.filter(i => i.name.toLowerCase().includes(query.toLowerCase())) : items;
  const selected = items.find(i => i.id === value);

  if (loading) return (
    <div className="flex items-center gap-2 text-muted-foreground text-sm py-3">
      <Loader2 className="w-4 h-4 animate-spin" /> Loading…
    </div>
  );

  if (!open && selected) return (
    <div className="flex items-center gap-2 w-full border border-input rounded-xl px-3 py-2.5 text-sm bg-background">
      <MapPin className="w-4 h-4 text-primary shrink-0" />
      <span className="flex-1 font-medium text-foreground">{selected.name}</span>
      {onClear && (
        <button onClick={() => { onClear(); setQuery(''); }} className="text-muted-foreground hover:text-foreground">
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );

  return (
    <div className="space-y-1">
      <div className="flex items-center gap-2 w-full border border-input rounded-xl px-3 py-2.5 text-sm bg-background focus-within:ring-2 focus-within:ring-primary/30">
        <Search className="w-4 h-4 text-muted-foreground shrink-0" />
        <input
          autoFocus={open}
          className="flex-1 bg-transparent outline-none placeholder:text-muted-foreground text-sm"
          placeholder={open ? searchPlaceholder : placeholder}
          value={query}
          onFocus={() => setOpen(true)}
          onChange={e => setQuery(e.target.value)}
        />
        {query && (
          <button onClick={() => setQuery('')} className="text-muted-foreground hover:text-foreground">
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
      {open && (
        <div className="border border-input rounded-xl bg-background shadow-md overflow-hidden">
          <div className="max-h-52 overflow-y-auto">
            {filtered.length === 0
              ? <p className="text-sm text-muted-foreground px-3 py-3">No results</p>
              : filtered.map(item => (
                <button
                  key={item.id}
                  className="w-full text-left px-3 py-2.5 text-sm hover:bg-primary/5 transition-colors border-b border-slate-50 last:border-0"
                  onClick={() => { onSelect(item.id, item.name); setOpen(false); setQuery(''); }}
                >
                  {item.name}
                </button>
              ))
            }
          </div>
        </div>
      )}
    </div>
  );
}

// ─── LocationStep ────────────────────────────────────────────────────────────

function LocationStep({
  states, cities, loadingStates, loadingCities,
  stateId, cityId, locationLabel,
  onStateChange, onCityChange, onLabelChange,
}: {
  states: LocationRow[]; cities: LocationRow[];
  loadingStates: boolean; loadingCities: boolean;
  stateId: string; stateName: string; cityId: string; cityName: string;
  locationLabel: string;
  onStateChange: (id: string, name: string) => void;
  onCityChange: (id: string, name: string) => void;
  onLabelChange: (label: string) => void;
}) {
  const isCustom = !LOCATION_LABEL_PRESETS.includes(locationLabel as typeof LOCATION_LABEL_PRESETS[number]);

  return (
    <div className="space-y-5">
      <p className="text-sm text-muted-foreground text-center flex items-center justify-center gap-1">
        <MapPin className="w-4 h-4" /> Where are you based?
      </p>
      <div className="space-y-2">
        <Label>State</Label>
        <SearchablePicker
          items={states} value={stateId}
          placeholder="Search for your state…" searchPlaceholder="Type to search states…"
          loading={loadingStates} onSelect={onStateChange} onClear={() => onStateChange('', '')}
        />
      </div>
      {stateId && (
        <div className="space-y-2">
          <Label>City / District <span className="text-muted-foreground font-normal">(optional)</span></Label>
          <SearchablePicker
            items={cities} value={cityId}
            placeholder="Search for your city…" searchPlaceholder="Type to search cities…"
            loading={loadingCities} onSelect={onCityChange} onClear={() => onCityChange('', '')}
          />
        </div>
      )}
      <div className="space-y-2 pt-1">
        <Label>Name this location <span className="text-muted-foreground font-normal">(optional)</span></Label>
        <div className="flex flex-wrap gap-2">
          {LOCATION_LABEL_PRESETS.map(preset => (
            <button
              key={preset}
              type="button"
              onClick={() => onLabelChange(preset)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 text-sm transition-all',
                (!isCustom && locationLabel === preset)
                  ? 'border-primary bg-primary/5 font-medium text-primary'
                  : 'border-slate-200 bg-white hover:border-slate-300 text-foreground'
              )}
            >
              <span>{LOCATION_LABEL_ICONS[preset]}</span>
              {preset}
            </button>
          ))}
          <button
            type="button"
            onClick={() => onLabelChange('')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 text-sm transition-all',
              isCustom
                ? 'border-primary bg-primary/5 font-medium text-primary'
                : 'border-slate-200 bg-white hover:border-slate-300 text-foreground'
            )}
          >
            ✏️ Custom
          </button>
        </div>
        {isCustom && (
          <Input
            autoFocus
            placeholder="e.g. Grandma's village, Office 2…"
            value={locationLabel}
            onChange={e => onLabelChange(e.target.value)}
            className="rounded-xl"
          />
        )}
      </div>
    </div>
  );
}

// ─── ProfileOnboarding ───────────────────────────────────────────────────────

export interface ProfileOnboardingProps {
  onComplete: () => void;
  /** 'create' (default) for new profile, 'edit' to update existing */
  mode?: 'create' | 'edit';
  /** Pre-fill wizard when editing */
  initialValues?: Partial<WizardState>;
  /** Required when mode='edit' */
  profileId?: string;
  /** Override outer container class (default: min-h-screen) */
  containerClassName?: string;
}

export function ProfileOnboarding({
  onComplete, mode = 'create', initialValues, profileId, containerClassName,
}: ProfileOnboardingProps) {
  const { user } = useAuth();
  const { slug: appSlug, name: appName, allowedProfileTypes } = useAppConfig();
  const { toast } = useToast();

  const STEPS: WizardStep[] = mode === 'edit' ? ['causes', 'location', 'details'] : ['role', 'causes', 'location', 'details'];

  const [step, setStep] = useState<WizardStep>(STEPS[0]);
  const [submitting, setSubmitting] = useState(false);

  const [state, setState] = useState<WizardState>({ ...EMPTY_STATE, ...initialValues });

  const [categories, setCategories] = useState<Category[]>([]);
  const [states, setStates] = useState<LocationRow[]>([]);
  const [cities, setCities] = useState<LocationRow[]>([]);
  const [loadingCats, setLoadingCats] = useState(false);
  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);

  const roleCards = allowedProfileTypes?.length
    ? ALL_ROLE_CARDS.filter(c => allowedProfileTypes.includes(c.slug))
    : ALL_ROLE_CARDS;

  useEffect(() => {
    setLoadingCats(true);
    supabase.from('categories').select('id, slug, label, icon, color')
      .is('parent_id', null).order('sort_order')
      .then(({ data }) => { setCategories(data || []); setLoadingCats(false); });
  }, []);

  useEffect(() => {
    setLoadingStates(true);
    supabase.from('locations').select('id, slug, name').eq('type', 'state').order('name')
      .then(({ data }) => { setStates(data || []); setLoadingStates(false); });
  }, []);

  // Resolve stateId from stateName when editing and states are loaded
  useEffect(() => {
    if (mode === 'edit' && states.length > 0 && !state.stateId && state.stateName) {
      const match = states.find(s => s.name === state.stateName);
      if (match) setState(s => ({ ...s, stateId: match.id }));
    }
  }, [states, mode]);

  useEffect(() => {
    if (!state.stateId) { setCities([]); return; }
    setLoadingCities(true);
    supabase.from('locations').select('id, slug, name')
      .eq('type', 'city').eq('parent_id', state.stateId).order('name')
      .then(({ data }) => { setCities(data || []); setLoadingCities(false); });
  }, [state.stateId]);

  // Resolve cityId from cityName when editing and cities are loaded
  useEffect(() => {
    if (mode === 'edit' && cities.length > 0 && !state.cityId && state.cityName && state.cityName !== state.stateName) {
      const match = cities.find(c => c.name === state.cityName);
      if (match) setState(s => ({ ...s, cityId: match.id }));
    }
  }, [cities, mode]);

  const currentStepIndex = STEPS.indexOf(step);
  const progressPct = ((currentStepIndex + 1) / STEPS.length) * 100;

  const isDetailsValid = () => {
    if (state.roleSlug === 'volunteer') return !!state.availableHours;
    if (state.roleSlug === 'donor') return !!state.budgetRange;
    if (state.roleSlug === 'startup') return !!state.orgName && !!state.stage;
    if (state.roleSlug === 'ngo-founder') return !!state.orgName;
    if (state.roleSlug === 'innovator') return !!state.innovationArea;
    return true;
  };

  const canAdvance = () => {
    if (step === 'role') return !!state.roleSlug;
    if (step === 'causes') return state.selectedCauses.length > 0;
    if (step === 'location') return !!state.stateId;
    if (step === 'details') return isDetailsValid();
    return false;
  };

  const goNext = () => { const n = STEPS[currentStepIndex + 1]; if (n) setStep(n); };
  const goBack = () => { const p = STEPS[currentStepIndex - 1]; if (p) setStep(p); };

  const toggleCause = (id: string) =>
    setState(s => ({
      ...s,
      selectedCauses: s.selectedCauses.includes(id)
        ? s.selectedCauses.filter(c => c !== id)
        : [...s.selectedCauses, id],
    }));

  const buildMetadata = (): Record<string, unknown> => {
    const locationId = state.cityId || state.stateId || null;
    const locationName = state.cityName || state.stateName || null;
    const savedLocation = locationId
      ? [{
          label: state.locationLabel || 'Home',
          locationId,
          locationName,
          stateId: state.stateId || null,
        }]
      : [];

    const m: Record<string, unknown> = {
      causes: state.selectedCauses,
      stateId: state.stateId || null,
      locationId,
      locationName,
      locationState: state.stateName || null,
      savedLocations: savedLocation,
    };
    if (state.roleSlug === 'volunteer') {
      m.availableHoursPerWeek = state.availableHours;
      if (state.skills) m.skills = state.skills.split(',').map(s => s.trim()).filter(Boolean);
    } else if (state.roleSlug === 'donor') {
      m.budgetRange = state.budgetRange;
    } else if (state.roleSlug === 'startup') {
      m.orgName = state.orgName; m.stage = state.stage;
    } else if (state.roleSlug === 'ngo-founder') {
      m.orgName = state.orgName;
      if (state.registrationNumber) m.registrationNumber = state.registrationNumber;
    } else if (state.roleSlug === 'innovator') {
      m.innovationArea = state.innovationArea;
    }
    return m;
  };

  const handleSubmit = async () => {
    if (!user) return;
    setSubmitting(true);
    try {
      if (mode === 'edit') {
        if (!profileId) throw new Error('profileId required for edit');
        const { error } = await supabase.from('user_profiles').update({
          organization: state.orgName || null,
          metadata: buildMetadata(),
          updated_at: new Date().toISOString(),
        }).eq('id', profileId);
        if (error) throw error;
        toast({ title: 'Profile updated!' });
      } else {
        const { data: app } = await supabase.from('apps').select('id').eq('slug', appSlug).single();
        if (!app) throw new Error('App not found');

        let profileTypeId: string | null = null;
        const { data: pt } = await supabase.from('profile_types').select('id').eq('slug', state.roleSlug).single();
        if (pt) {
          profileTypeId = pt.id;
        } else {
          const card = ALL_ROLE_CARDS.find(c => c.slug === state.roleSlug);
          if (card) {
            const { data: newPt } = await supabase.from('profile_types')
              .insert({ slug: card.slug, label: card.label }).select().single();
            profileTypeId = newPt?.id ?? null;
          }
        }
        if (!profileTypeId) throw new Error('Invalid role');

        const { error: profileError } = await supabase.from('user_profiles').insert({
          user_id: user.id, app_id: app.id, profile_type_id: profileTypeId,
          title: state.roleLabel, organization: state.orgName || null,
          metadata: buildMetadata(), is_primary: true,
        });
        if (profileError) throw profileError;

        const { data: existingWallet } = await supabase.from('wallets').select('id').eq('user_id', user.id).single();
        if (!existingWallet) {
          const rules = getBillingRules(state.roleSlug);
          const { data: wallet } = await supabase.from('wallets')
            .insert({ user_id: user.id, balance: rules.initialCredits - 1, plan: 'free' })
            .select().single();
          if (wallet) {
            await supabase.from('wallet_transactions').insert([
              { wallet_id: wallet.id, amount: rules.initialCredits, type: 'bonus', description: `Welcome credits (${state.roleSlug})` },
              { wallet_id: wallet.id, amount: -1, type: 'consumption', description: `Initial profile creation: ${state.roleLabel}` },
            ]);
          }
        }
        toast({ title: 'Profile created!', description: `Welcome to ${appName}. Let's get started!` });
      }
      onComplete();
    } catch (err: any) {
      toast({ variant: 'destructive', title: mode === 'edit' ? 'Update failed' : 'Setup failed', description: err.message || 'Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  const outerClass = containerClassName ?? 'min-h-screen bg-gradient-to-b from-orange-50/60 to-white';

  return (
    <div className={cn('flex flex-col', outerClass)}>
      {/* Header */}
      <div className="px-6 pt-8 pb-5 text-center">
        <h1 className="text-xl font-bold text-foreground tracking-tight">
          {mode === 'edit' ? 'Edit profile' : 'Set up your profile'}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Step {currentStepIndex + 1} of {STEPS.length} — {stepLabel(step)}
        </p>
        <div className="mt-3 h-1.5 bg-slate-100 rounded-full max-w-sm mx-auto overflow-hidden">
          <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      {/* Step content */}
      <div className="flex-1 overflow-y-auto px-4 pb-6 max-w-xl mx-auto w-full">

        {/* Step 1: Role */}
        {step === 'role' && (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground text-center mb-4">
              Choose the role that best describes you. You can add more profiles later.
            </p>
            {roleCards.map(card => {
              const Icon = card.icon;
              const isSelected = state.roleSlug === card.slug;
              return (
                <button key={card.slug}
                  onClick={() => setState(s => ({ ...s, roleSlug: card.slug, roleLabel: card.label }))}
                  className={cn(
                    'w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all',
                    isSelected ? 'border-primary bg-primary/5 shadow-sm' : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                  )}
                >
                  <div className={cn('p-3 rounded-xl border', card.color)}><Icon className="w-6 h-6" /></div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground text-sm">{card.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{card.description}</p>
                  </div>
                  {isSelected && <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />}
                </button>
              );
            })}
          </div>
        )}

        {/* Step 2: Causes */}
        {step === 'causes' && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground text-center">
              Select the causes you care about most. Pick as many as you like.
            </p>
            {loadingCats ? (
              <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>
            ) : categories.length === 0 ? (
              <p className="text-center text-muted-foreground text-sm py-8">No causes available yet.</p>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {categories.map(cat => {
                  const selected = state.selectedCauses.includes(cat.id);
                  const CatIcon = cat.icon ? LUCIDE_ICON_MAP[cat.icon] : null;
                  return (
                    <button key={cat.id} onClick={() => toggleCause(cat.id)}
                      className={cn(
                        'flex items-center gap-2 p-3 rounded-xl border-2 text-left transition-all text-sm',
                        selected ? 'border-primary bg-primary/5 font-medium text-primary' : 'border-slate-200 bg-white hover:border-slate-300 text-foreground'
                      )}
                    >
                      {CatIcon && <CatIcon className="w-4 h-4 shrink-0" style={cat.color ? { color: cat.color } : undefined} />}
                      <span className="flex-1 leading-tight">{cat.label}</span>
                      {selected && <CheckCircle2 className="w-4 h-4 shrink-0 text-primary" />}
                    </button>
                  );
                })}
              </div>
            )}
            {state.selectedCauses.length > 0 && (
              <p className="text-xs text-center text-primary font-medium">{state.selectedCauses.length} selected</p>
            )}
          </div>
        )}

        {/* Step 3: Location */}
        {step === 'location' && (
          <LocationStep
            states={states} cities={cities}
            loadingStates={loadingStates} loadingCities={loadingCities}
            stateId={state.stateId} stateName={state.stateName}
            cityId={state.cityId} cityName={state.cityName}
            locationLabel={state.locationLabel}
            onStateChange={(id, name) => setState(s => ({ ...s, stateId: id, stateName: name, cityId: '', cityName: '' }))}
            onCityChange={(id, name) => setState(s => ({ ...s, cityId: id, cityName: name }))}
            onLabelChange={(label) => setState(s => ({ ...s, locationLabel: label }))}
          />
        )}

        {/* Step 4: Details */}
        {step === 'details' && (
          <div className="space-y-5">
            {state.roleSlug === 'volunteer' && (
              <>
                <div className="space-y-2">
                  <Label className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> Available time per week</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {AVAILABLE_HOURS_OPTIONS.map(opt => (
                      <button key={opt.value} onClick={() => setState(s => ({ ...s, availableHours: opt.value }))}
                        className={cn('p-3 rounded-xl border-2 text-sm text-left transition-all',
                          state.availableHours === opt.value ? 'border-primary bg-primary/5 font-medium text-primary' : 'border-slate-200 bg-white hover:border-slate-300'
                        )}>{opt.label}</button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Skills you can offer <span className="text-muted-foreground font-normal">(optional, comma-separated)</span></Label>
                  <Input placeholder="e.g. teaching, coding, design" value={state.skills} onChange={e => setState(s => ({ ...s, skills: e.target.value }))} />
                </div>
              </>
            )}
            {state.roleSlug === 'donor' && (
              <div className="space-y-2">
                <Label>Approximate annual donation budget</Label>
                <div className="grid grid-cols-2 gap-2">
                  {BUDGET_OPTIONS.map(opt => (
                    <button key={opt.value} onClick={() => setState(s => ({ ...s, budgetRange: opt.value }))}
                      className={cn('p-3 rounded-xl border-2 text-sm text-left transition-all',
                        state.budgetRange === opt.value ? 'border-primary bg-primary/5 font-medium text-primary' : 'border-slate-200 bg-white hover:border-slate-300'
                      )}>{opt.label}</button>
                  ))}
                </div>
              </div>
            )}
            {state.roleSlug === 'startup' && (
              <>
                <div className="space-y-2">
                  <Label>Startup / Organisation name</Label>
                  <Input placeholder="e.g. GreenFuture Technologies" value={state.orgName} onChange={e => setState(s => ({ ...s, orgName: e.target.value }))} />
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-1.5"><Target className="w-4 h-4" /> Current stage</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {STAGE_OPTIONS.map(opt => (
                      <button key={opt.value} onClick={() => setState(s => ({ ...s, stage: opt.value }))}
                        className={cn('p-3 rounded-xl border-2 text-sm text-left transition-all',
                          state.stage === opt.value ? 'border-primary bg-primary/5 font-medium text-primary' : 'border-slate-200 bg-white hover:border-slate-300'
                        )}>{opt.label}</button>
                    ))}
                  </div>
                </div>
              </>
            )}
            {state.roleSlug === 'ngo-founder' && (
              <>
                <div className="space-y-2">
                  <Label>Organisation name</Label>
                  <Input placeholder="e.g. Jan Kalyan Samiti" value={state.orgName} onChange={e => setState(s => ({ ...s, orgName: e.target.value }))} />
                </div>
                <div className="space-y-2">
                  <Label>Registration number <span className="text-muted-foreground font-normal">(optional)</span></Label>
                  <Input placeholder="e.g. NGO-MH-2024-001" value={state.registrationNumber} onChange={e => setState(s => ({ ...s, registrationNumber: e.target.value }))} />
                </div>
              </>
            )}
            {state.roleSlug === 'innovator' && (
              <div className="space-y-2">
                <Label>Primary area of innovation</Label>
                <div className="grid grid-cols-2 gap-2">
                  {INNOVATION_AREAS.map(opt => (
                    <button key={opt.value} onClick={() => setState(s => ({ ...s, innovationArea: opt.value }))}
                      className={cn('p-3 rounded-xl border-2 text-sm text-left transition-all',
                        state.innovationArea === opt.value ? 'border-primary bg-primary/5 font-medium text-primary' : 'border-slate-200 bg-white hover:border-slate-300'
                      )}>{opt.label}</button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer nav */}
      <div className="sticky bottom-0 bg-white/95 backdrop-blur border-t border-slate-100 px-4 py-4 flex gap-3 max-w-xl mx-auto w-full">
        {currentStepIndex > 0 && (
          <Button variant="outline" onClick={goBack} className="gap-1 rounded-xl">
            <ChevronLeft className="w-4 h-4" /> Back
          </Button>
        )}
        {step !== 'details' ? (
          <Button onClick={goNext} disabled={!canAdvance()} className="flex-1 rounded-xl gap-1">
            Continue <ChevronRight className="w-4 h-4" />
          </Button>
        ) : (
          <Button onClick={handleSubmit} disabled={submitting || !canAdvance()} className="flex-1 rounded-xl gap-2">
            {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
            {mode === 'edit' ? 'Save changes' : 'Complete Setup'}
          </Button>
        )}
      </div>
    </div>
  );
}
