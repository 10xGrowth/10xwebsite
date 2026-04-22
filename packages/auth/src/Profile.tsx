'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./use-auth";
import { useGlobalProfile, useUserProfiles } from "./use-profile";
import { useAppConfig } from "@platform/config";
import { Button } from "@platform/ui/components/button";
import { Input } from "@platform/ui/components/input";
import { Label } from "@platform/ui/components/label";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@platform/ui/components/sheet";
import { useToast, cn } from "@platform/ui";
import { User, Plus, Pencil, Trash2, Save, X, Star } from "lucide-react";
import { TYPE_ICONS, TYPE_COLORS } from "./constants";
import { AvatarUpload } from "./AvatarUpload";
import { ProfileOnboarding } from "./ProfileOnboarding";
import type { WizardState } from "./ProfileOnboarding";
import type { UserProfileWithType } from "./use-profile";

// Map a saved user_profile back to WizardState for the edit wizard
function profileToWizardState(p: UserProfileWithType): Partial<WizardState> {
  const m = (p.metadata || {}) as Record<string, unknown>;
  return {
    roleSlug: p.profile_type?.slug ?? '',
    roleLabel: p.title,
    selectedCauses: Array.isArray(m.causes) ? (m.causes as string[]) : [],
    stateId: typeof m.stateId === 'string' ? m.stateId : '',
    stateName: typeof m.locationState === 'string' ? m.locationState : '',
    cityId: '',
    cityName: typeof m.locationName === 'string' && m.locationName !== m.locationState ? m.locationName : '',
    availableHours: typeof m.availableHoursPerWeek === 'string' ? m.availableHoursPerWeek : '',
    skills: Array.isArray(m.skills) ? (m.skills as string[]).join(', ') : '',
    budgetRange: typeof m.budgetRange === 'string' ? m.budgetRange : '',
    orgName: typeof m.orgName === 'string' ? m.orgName : (p.organization ?? ''),
    stage: typeof m.stage === 'string' ? m.stage : '',
    registrationNumber: typeof m.registrationNumber === 'string' ? m.registrationNumber : '',
    innovationArea: typeof m.innovationArea === 'string' ? m.innovationArea : '',
  };
}

export default function Profile({
  navigation,
  containerClassName,
}: {
  navigation?: React.ReactNode;
  containerClassName?: string;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth();
  const { slug: currentAppSlug } = useAppConfig();
  const { profile, loading: profileLoading, updateProfile } = useGlobalProfile();
  const { profiles: allProfiles, loading: profilesLoading, refetch, updateProfile: updateUserProfile, deleteProfile } = useUserProfiles({ allApps: true });

  const userProfiles = allProfiles.filter(p => !p.app || p.app.slug === currentAppSlug);
  const otherAppProfiles = allProfiles.filter(p => p.app && p.app.slug !== currentAppSlug);

  // Global profile edit state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [editingGlobal, setEditingGlobal] = useState(false);
  const [savingGlobal, setSavingGlobal] = useState(false);

  // Wizard sheets
  const [addOpen, setAddOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<UserProfileWithType | null>(null);

  useEffect(() => {
    if (!authLoading && !user) router.push('/login');
  }, [user, authLoading, router]);

  useEffect(() => {
    if (profile) {
      setFullName(profile.fullName || '');
      setPhone(profile.phone || '');
      setLocation(profile.location || '');
    }
  }, [profile]);

  const handleSaveGlobal = async () => {
    setSavingGlobal(true);
    const { error } = await updateProfile({ fullName, phone, location }) || {};
    if (error) {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to update profile' });
    } else {
      toast({ title: 'Profile updated' });
      setEditingGlobal(false);
    }
    setSavingGlobal(false);
  };

  const handleDeleteProfile = async (id: string) => {
    if (!confirm('Delete this profile?')) return;
    const { error } = await deleteProfile(id);
    if (error) toast({ variant: 'destructive', title: 'Error', description: 'Failed to delete' });
    else toast({ title: 'Profile deleted' });
  };

  if (authLoading || profileLoading) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className={cn('bg-background/30', containerClassName)}>
      {navigation}
      <main className="max-w-3xl mx-auto px-4 py-8 space-y-8">

        {/* ── Account (global profile) ─────────────────────────────────────── */}
        <section className="bg-card rounded-3xl p-6 border border-border shadow-sm">
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-xl font-bold text-foreground">Account</h2>
            {!editingGlobal && (
              <Button variant="outline" size="sm" onClick={() => setEditingGlobal(true)}>
                <Pencil className="mr-2 h-4 w-4" /> Edit
              </Button>
            )}
          </div>
          <p className="text-xs text-muted-foreground mb-5">Shared across all apps — name, photo, and contact info.</p>

          <div className="flex items-start gap-5">
            <AvatarUpload
              currentUrl={profile?.avatarUrl}
              userId={user.id}
              pathPrefix="global"
              size="lg"
              onUploaded={async (url) => {
                const { error } = await updateProfile({ avatarUrl: url }) || {};
                if (error) toast({ variant: 'destructive', title: 'Upload failed' });
                else toast({ title: 'Photo updated' });
              }}
            />

            {editingGlobal ? (
              <div className="flex-1 space-y-4">
                <div>
                  <Label className="mb-1 block">Full Name</Label>
                  <Input value={fullName} onChange={e => setFullName(e.target.value)} />
                </div>
                <div>
                  <Label className="mb-1 block">Phone</Label>
                  <Input value={phone} onChange={e => setPhone(e.target.value)} />
                </div>
                <div>
                  <Label className="mb-1 block">Location</Label>
                  <Input value={location} onChange={e => setLocation(e.target.value)} placeholder="City, Country" />
                </div>
                <div className="flex gap-2 pt-1">
                  <Button onClick={handleSaveGlobal} disabled={savingGlobal} size="sm">
                    <Save className="mr-2 h-3.5 w-3.5" /> {savingGlobal ? 'Saving…' : 'Save'}
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setEditingGlobal(false)}>
                    <X className="mr-2 h-3.5 w-3.5" /> Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <dl className="flex-1 space-y-2 text-sm">
                {[
                  ['Email', user.email],
                  ['Name', profile?.fullName || '—'],
                  ['Phone', profile?.phone || '—'],
                  ['Location', profile?.location || '—'],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between py-2 border-b border-border/40 last:border-0">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="font-medium text-foreground">{v}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>

        {/* ── My Profiles ──────────────────────────────────────────────────── */}
        <section className="bg-card rounded-3xl p-6 border border-border shadow-sm">
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-xl font-bold text-foreground">My Profiles</h2>
            <Button size="sm" onClick={() => setAddOpen(true)}>
              <Plus className="mr-2 h-4 w-4" /> Add Profile
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mb-5">
            Multiple role-based profiles — e.g. Volunteer and Donor can coexist.
          </p>

          {profilesLoading ? (
            <div className="text-center py-8 text-muted-foreground text-sm">Loading…</div>
          ) : userProfiles.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <User className="mx-auto h-10 w-10 mb-3 opacity-20" />
              <p className="text-sm">No profiles yet. Click "Add Profile" to create one.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {userProfiles.map(p => {
                const typeSlug = p.profile_type?.slug ?? '';
                const Icon = TYPE_ICONS[typeSlug] || User;
                const colorClass = TYPE_COLORS[typeSlug] || 'bg-muted text-muted-foreground';
                const avatarUrl = (p.metadata as Record<string, unknown>)?.avatarUrl as string | undefined;

                return (
                  <div key={p.id} className="flex items-center gap-4 border border-border rounded-2xl p-4">
                    {/* Profile avatar */}
                    <AvatarUpload
                      currentUrl={avatarUrl}
                      userId={user.id}
                      pathPrefix={`profile-${p.id}`}
                      size="sm"
                      onUploaded={async (url) => {
                        const existing = (p.metadata || {}) as Record<string, unknown>;
                        const { error } = await updateUserProfile(p.id, { metadata: { ...existing, avatarUrl: url } });
                        if (error) toast({ variant: 'destructive', title: 'Upload failed' });
                        else { toast({ title: 'Photo updated' }); refetch(); }
                      }}
                    />

                    <div className={cn('p-2.5 rounded-xl shrink-0', colorClass)}>
                      <Icon size={18} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-sm text-foreground truncate">{p.title}</span>
                        {p.isPrimary && (
                          <span className="text-[10px] bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                            <Star className="w-2.5 h-2.5 fill-current" /> Primary
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground capitalize">{p.profile_type?.label || 'Unknown'}</p>
                      {p.organization && <p className="text-xs text-foreground/60 mt-0.5">{p.organization}</p>}
                    </div>

                    <div className="flex gap-1 shrink-0">
                      <Button variant="ghost" size="sm" onClick={() => setEditTarget(p)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive"
                        onClick={() => handleDeleteProfile(p.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* ── Profiles from other apps ─────────────────────────────────────── */}
        {otherAppProfiles.length > 0 && (
          <section className="bg-card rounded-3xl p-6 border border-border shadow-sm opacity-75">
            <h2 className="text-lg font-bold text-foreground mb-1">Profiles from other platforms</h2>
            <p className="text-xs text-muted-foreground mb-4">Created on other apps in our ecosystem.</p>
            <div className="space-y-3">
              {otherAppProfiles.map(p => {
                const Icon = TYPE_ICONS[p.profile_type?.slug ?? ''] || User;
                const colorClass = TYPE_COLORS[p.profile_type?.slug ?? ''] || 'bg-muted text-muted-foreground';
                return (
                  <div key={p.id} className="flex items-center gap-4 border border-border rounded-2xl p-4 bg-muted/20">
                    <div className={cn('p-2.5 rounded-xl', colorClass)}><Icon size={18} /></div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm">{p.title}</span>
                        <span className="text-[10px] bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                          {p.app?.name || p.app?.slug}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground capitalize">{p.profile_type?.label || 'Unknown'}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>

      {/* Add Profile Sheet */}
      <Sheet open={addOpen} onOpenChange={setAddOpen}>
        <SheetContent side="right" className="w-full sm:max-w-lg p-0 overflow-y-auto">
          <SheetHeader className="sr-only">
            <SheetTitle>Add Profile</SheetTitle>
          </SheetHeader>
          <ProfileOnboarding
            mode="create"
            containerClassName="min-h-full bg-gradient-to-b from-orange-50/60 to-white"
            onComplete={() => { setAddOpen(false); refetch(); }}
          />
        </SheetContent>
      </Sheet>

      {/* Edit Profile Sheet */}
      <Sheet open={!!editTarget} onOpenChange={open => { if (!open) setEditTarget(null); }}>
        <SheetContent side="right" className="w-full sm:max-w-lg p-0 overflow-y-auto">
          <SheetHeader className="sr-only">
            <SheetTitle>Edit Profile</SheetTitle>
          </SheetHeader>
          {editTarget && (
            <ProfileOnboarding
              mode="edit"
              profileId={editTarget.id}
              initialValues={profileToWizardState(editTarget)}
              containerClassName="min-h-full bg-gradient-to-b from-orange-50/60 to-white"
              onComplete={() => { setEditTarget(null); refetch(); }}
            />
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
