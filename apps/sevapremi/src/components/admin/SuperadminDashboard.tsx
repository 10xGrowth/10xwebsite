'use client';

import Link from 'next/link';
import { useCallback, useDeferredValue, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase, useAuth, useGlobalProfile } from '@platform/auth';
import { useToast } from '@platform/ui';
import { Badge } from '@platform/ui/components/badge';
import { Button } from '@platform/ui/components/button';
import { Input } from '@platform/ui/components/input';
import { Label } from '@platform/ui/components/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@platform/ui/components/select';
import { Switch } from '@platform/ui/components/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@platform/ui/components/tabs';
import { Textarea } from '@platform/ui/components/textarea';
import {
  ExternalLink,
  RefreshCw,
  Save,
  Search,
  Shield,
  Sparkles,
  UserRoundSearch,
} from 'lucide-react';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';

type AdminListUser = {
  id: string;
  fullName: string;
  email: string;
  location: string | null;
  isAdmin: boolean;
  createdAt: string;
  apps: string[];
  profileTypes: string[];
  hasInterview: boolean;
  interviewHandle: string | null;
  interviewVisibility: string | null;
};

type AdminStats = {
  totalUsers: number;
  admins: number;
  interviews: number;
  publicInterviews: number;
};

type AdminUserDetail = {
  user: {
    id: string;
    fullName: string;
    email: string;
    phone: string | null;
    avatarUrl: string | null;
    dateOfBirth: string | null;
    location: string | null;
    isAdmin: boolean;
    createdAt: string;
    updatedAt: string;
  };
  profiles: Array<{
    id: string;
    userId: string;
    appId: string;
    appName: string | null;
    appSlug: string | null;
    profileTypeId: string;
    profileTypeLabel: string | null;
    profileTypeSlug: string | null;
    title: string;
    bio: string | null;
    organization: string | null;
    isPrimary: boolean | null;
    createdAt: string;
    updatedAt: string;
  }>;
  interview: {
    id: string;
    appId: string;
    appName: string | null;
    appSlug: string | null;
    userId: string;
    handle: string;
    displayName: string;
    tagline: string | null;
    photoUrl: string | null;
    introVideoUrl: string | null;
    introVideoKind: string;
    locationText: string | null;
    focusAreas: string[] | null;
    isFeatured: boolean;
    visibility: string;
    summary: string | null;
    publishedAt: string | null;
    updatedAt: string;
  } | null;
};

type GlobalProfileForm = {
  fullName: string;
  phone: string;
  avatarUrl: string;
  dateOfBirth: string;
  location: string;
  isAdmin: boolean;
};

type UserProfileForm = {
  title: string;
  bio: string;
  organization: string;
  isPrimary: boolean;
};

type InterviewForm = {
  displayName: string;
  tagline: string;
  photoUrl: string;
  introVideoUrl: string;
  introVideoKind: string;
  locationText: string;
  focusAreas: string;
  visibility: string;
  summary: string;
  isFeatured: boolean;
};

const EMPTY_STATS: AdminStats = {
  totalUsers: 0,
  admins: 0,
  interviews: 0,
  publicInterviews: 0,
};

function formatDate(value: string | null) {
  if (!value) return 'Not set';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

function joinFocusAreas(value: string[] | null | undefined) {
  return (value ?? []).join(', ');
}

function splitFocusAreas(value: string) {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export function SuperadminDashboard() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth();
  const { profile, loading: profileLoading } = useGlobalProfile();

  const [token, setToken] = useState<string | null>(null);
  const [canAccess, setCanAccess] = useState(false);
  const [users, setUsers] = useState<AdminListUser[]>([]);
  const [stats, setStats] = useState<AdminStats>(EMPTY_STATS);
  const [search, setSearch] = useState('');
  const deferredSearch = useDeferredValue(search);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [listLoading, setListLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [selectedUserDetail, setSelectedUserDetail] = useState<AdminUserDetail | null>(null);
  const [globalForm, setGlobalForm] = useState<GlobalProfileForm>({
    fullName: '',
    phone: '',
    avatarUrl: '',
    dateOfBirth: '',
    location: '',
    isAdmin: false,
  });
  const [userProfileForms, setUserProfileForms] = useState<Record<string, UserProfileForm>>({});
  const [interviewForm, setInterviewForm] = useState<InterviewForm | null>(null);
  const [savingGlobal, setSavingGlobal] = useState(false);
  const [savingProfileId, setSavingProfileId] = useState<string | null>(null);
  const [savingInterview, setSavingInterview] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function initializeAdmin() {
      if (authLoading || profileLoading) return;

      if (!user) {
        router.replace('/login');
        return;
      }

      if (!profile?.isAdmin) {
        router.replace('/dashboard');
        return;
      }

      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.replace('/login');
        return;
      }

      const response = await fetch('/api/admin/check', {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });

      if (!response.ok) {
        router.replace('/dashboard');
        return;
      }

      if (!cancelled) {
        setToken(session.access_token);
        setCanAccess(true);
      }
    }

    void initializeAdmin();

    return () => {
      cancelled = true;
    };
  }, [authLoading, profile?.isAdmin, profileLoading, router, user]);

  const fetchUsers = useCallback(async () => {
    if (!canAccess || !token) return;

    setListLoading(true);

    try {
      const params = new URLSearchParams({
        page: String(page),
        search: deferredSearch,
      });

      const response = await fetch(`/api/admin/profiles?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) {
        throw new Error('Failed to load users');
      }

      const data = await response.json();

      setUsers(data.users ?? []);
      setPages(data.pages ?? 1);
      setStats(data.stats ?? EMPTY_STATS);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Unable to load users',
        description: 'Please refresh and try again.',
      });
    } finally {
      setListLoading(false);
    }
  }, [canAccess, deferredSearch, page, toast, token]);

  const fetchUserDetail = useCallback(
    async (userId: string) => {
      if (!token) return;

      setDetailLoading(true);

      try {
        const response = await fetch(`/api/admin/profiles/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) {
          throw new Error('Failed to load user details');
        }

        const data = (await response.json()) as AdminUserDetail;
        setSelectedUserDetail(data);
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Unable to load profile',
          description: 'Please select the user again.',
        });
      } finally {
        setDetailLoading(false);
      }
    },
    [toast, token],
  );

  useEffect(() => {
    void fetchUsers();
  }, [fetchUsers]);

  useEffect(() => {
    if (!selectedUserId && users[0]?.id) {
      setSelectedUserId(users[0].id);
    }
  }, [selectedUserId, users]);

  useEffect(() => {
    if (!selectedUserId || !token) return;
    void fetchUserDetail(selectedUserId);
  }, [fetchUserDetail, selectedUserId, token]);

  useEffect(() => {
    if (!selectedUserDetail) return;

    setGlobalForm({
      fullName: selectedUserDetail.user.fullName ?? '',
      phone: selectedUserDetail.user.phone ?? '',
      avatarUrl: selectedUserDetail.user.avatarUrl ?? '',
      dateOfBirth: selectedUserDetail.user.dateOfBirth ?? '',
      location: selectedUserDetail.user.location ?? '',
      isAdmin: selectedUserDetail.user.isAdmin,
    });

    setUserProfileForms(
      Object.fromEntries(
        selectedUserDetail.profiles.map((item) => [
          item.id,
          {
            title: item.title ?? '',
            bio: item.bio ?? '',
            organization: item.organization ?? '',
            isPrimary: Boolean(item.isPrimary),
          },
        ]),
      ),
    );

    setInterviewForm(
      selectedUserDetail.interview
        ? {
            displayName: selectedUserDetail.interview.displayName ?? '',
            tagline: selectedUserDetail.interview.tagline ?? '',
            photoUrl: selectedUserDetail.interview.photoUrl ?? '',
            introVideoUrl: selectedUserDetail.interview.introVideoUrl ?? '',
            introVideoKind: selectedUserDetail.interview.introVideoKind ?? 'embed',
            locationText: selectedUserDetail.interview.locationText ?? '',
            focusAreas: joinFocusAreas(selectedUserDetail.interview.focusAreas),
            visibility: selectedUserDetail.interview.visibility ?? 'draft',
            summary: selectedUserDetail.interview.summary ?? '',
            isFeatured: selectedUserDetail.interview.isFeatured,
          }
        : null,
    );
  }, [selectedUserDetail]);

  const handleGlobalSave = async () => {
    if (!selectedUserId || !token) return;

    setSavingGlobal(true);

    try {
      const response = await fetch(`/api/admin/profiles/${selectedUserId}`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(globalForm),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? 'Failed to update global profile');
      }

      setSelectedUserDetail((current) =>
        current ? { ...current, user: data.user } : current,
      );
      setUsers((current) =>
        current.map((item) =>
          item.id === selectedUserId
            ? {
                ...item,
                fullName: data.user.fullName,
                location: data.user.location,
                isAdmin: data.user.isAdmin,
              }
            : item,
        ),
      );

      toast({
        title: 'Global profile updated',
        description: `${data.user.fullName} has been updated.`,
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Could not save global profile',
        description:
          error instanceof Error ? error.message : 'Please try again.',
      });
    } finally {
      setSavingGlobal(false);
    }
  };

  const handleUserProfileSave = async (profileId: string) => {
    if (!token) return;

    const payload = userProfileForms[profileId];
    if (!payload) return;

    setSavingProfileId(profileId);

    try {
      const response = await fetch(`/api/admin/user-profiles/${profileId}`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? 'Failed to update app profile');
      }

      setSelectedUserDetail((current) => {
        if (!current) return current;

        const nextProfiles = current.profiles.map((item) => {
          if (payload.isPrimary && item.appId === data.profile.appId) {
            return {
              ...item,
              isPrimary: item.id === profileId,
            };
          }

          if (item.id === profileId) {
            return {
              ...item,
              title: data.profile.title,
              bio: data.profile.bio,
              organization: data.profile.organization,
              isPrimary: data.profile.isPrimary,
              updatedAt: data.profile.updatedAt,
            };
          }

          return item;
        });

        return { ...current, profiles: nextProfiles };
      });

      toast({
        title: 'App profile updated',
        description: 'The selected profile card has been saved.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Could not save app profile',
        description:
          error instanceof Error ? error.message : 'Please try again.',
      });
    } finally {
      setSavingProfileId(null);
    }
  };

  const handleInterviewSave = async () => {
    if (!selectedUserDetail?.interview || !interviewForm || !token) return;

    setSavingInterview(true);

    try {
      const response = await fetch(
        `/api/admin/interviews/${selectedUserDetail.interview.id}`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...interviewForm,
            focusAreas: splitFocusAreas(interviewForm.focusAreas),
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? 'Failed to update changemaker profile');
      }

      setSelectedUserDetail((current) =>
        current ? { ...current, interview: data.interview } : current,
      );

      toast({
        title: 'Changemaker profile updated',
        description: 'The public profile header has been saved.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Could not save changemaker profile',
        description:
          error instanceof Error ? error.message : 'Please try again.',
      });
    } finally {
      setSavingInterview(false);
    }
  };

  if (authLoading || profileLoading || !canAccess) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-t-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <DashboardHeader
        title="Superadmin Dashboard"
        subtitle="Profile editor"
        description="Search any user, update their global profile, adjust app-specific profile cards, and edit their public changemaker header without logging into their account."
      >
        <Button
          size="sm"
          variant="outline"
          className="gap-1.5"
          onClick={() => {
            void fetchUsers();
            if (selectedUserId) {
              void fetchUserDetail(selectedUserId);
            }
          }}
        >
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
      </DashboardHeader>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-border bg-card p-5">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
            Total Users
          </p>
          <p className="mt-3 text-3xl font-semibold text-foreground">{stats.totalUsers}</p>
        </div>
        <div className="rounded-3xl border border-border bg-card p-5">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
            Admins
          </p>
          <p className="mt-3 text-3xl font-semibold text-foreground">{stats.admins}</p>
        </div>
        <div className="rounded-3xl border border-border bg-card p-5">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
            Interviews
          </p>
          <p className="mt-3 text-3xl font-semibold text-foreground">{stats.interviews}</p>
        </div>
        <div className="rounded-3xl border border-border bg-card p-5">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
            Public Profiles
          </p>
          <p className="mt-3 text-3xl font-semibold text-foreground">
            {stats.publicInterviews}
          </p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
        <aside className="rounded-3xl border border-border bg-card p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-foreground">People</h3>
              <p className="text-sm text-muted-foreground">
                Pick a user to edit their profile state.
              </p>
            </div>
            <Badge variant="outline" className="border-primary/20 bg-primary/10 text-primary">
              {users.length} shown
            </Badge>
          </div>

          <div className="relative mt-4">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search by name or email"
              className="pl-9"
            />
          </div>

          <div className="mt-4 max-h-[62vh] space-y-3 overflow-y-auto pr-1">
            {listLoading ? (
              <div className="flex justify-center py-12">
                <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-t-2 border-primary" />
              </div>
            ) : users.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border px-4 py-10 text-center text-sm text-muted-foreground">
                No users matched that search.
              </div>
            ) : (
              users.map((item) => {
                const active = item.id === selectedUserId;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedUserId(item.id)}
                    className={`w-full rounded-2xl border px-4 py-4 text-left transition ${
                      active
                        ? 'border-primary/30 bg-primary/5'
                        : 'border-border bg-background hover:border-primary/20 hover:bg-muted/30'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate font-medium text-foreground">{item.fullName}</p>
                        <p className="truncate text-sm text-muted-foreground">{item.email}</p>
                      </div>
                      {item.isAdmin && (
                        <Badge
                          variant="outline"
                          className="border-emerald-200 bg-emerald-50 text-emerald-700"
                        >
                          Admin
                        </Badge>
                      )}
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.profileTypes.slice(0, 3).map((type) => (
                        <Badge key={type} variant="secondary" className="capitalize">
                          {type.replace(/_/g, ' ')}
                        </Badge>
                      ))}
                      {item.hasInterview && (
                        <Badge
                          variant="outline"
                          className="border-secondary/20 bg-secondary/10 text-secondary"
                        >
                          {item.interviewVisibility ?? 'draft'} interview
                        </Badge>
                      )}
                    </div>

                    {item.apps.length > 0 && (
                      <p className="mt-3 text-xs text-muted-foreground">
                        Apps: {item.apps.join(', ')}
                      </p>
                    )}
                  </button>
                );
              })
            )}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
            <p className="text-xs text-muted-foreground">
              Page {page} of {pages}
            </p>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                disabled={page <= 1}
                onClick={() => setPage((current) => current - 1)}
              >
                Prev
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={page >= pages}
                onClick={() => setPage((current) => current + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        </aside>

        <section className="space-y-6">
          {!selectedUserId ? (
            <div className="flex min-h-[28rem] items-center justify-center rounded-3xl border border-dashed border-border bg-card px-6 py-12 text-center">
              <div className="max-w-md space-y-3">
                <UserRoundSearch className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="text-xl font-semibold text-foreground">Select a user</h3>
                <p className="text-sm text-muted-foreground">
                  Choose someone from the list to start editing their profile data and
                  changemaker page settings.
                </p>
              </div>
            </div>
          ) : detailLoading || !selectedUserDetail ? (
            <div className="flex min-h-[28rem] items-center justify-center rounded-3xl border border-border bg-card">
              <div className="h-10 w-10 animate-spin rounded-full border-b-2 border-t-2 border-primary" />
            </div>
          ) : (
            <>
              <div className="rounded-3xl border border-border bg-card p-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-2xl font-semibold text-foreground">
                        {selectedUserDetail.user.fullName}
                      </h3>
                      {selectedUserDetail.user.isAdmin && (
                        <Badge className="bg-emerald-600 text-white">Superadmin</Badge>
                      )}
                      {selectedUserDetail.interview?.isFeatured && (
                        <Badge className="bg-amber-500 text-white">
                          <Sparkles className="mr-1 h-3 w-3" />
                          Featured
                        </Badge>
                      )}
                    </div>

                    <p className="text-sm text-muted-foreground">
                      {selectedUserDetail.user.email}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {selectedUserDetail.profiles.map((item) => (
                        <Badge key={item.id} variant="outline" className="capitalize">
                          {(item.appName ?? item.appSlug ?? 'Unknown app').toLowerCase()}:
                          {' '}
                          {(item.profileTypeLabel ?? item.profileTypeSlug ?? 'profile').toLowerCase()}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-border bg-background px-4 py-3">
                      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                        Joined
                      </p>
                      <p className="mt-1 text-sm font-medium text-foreground">
                        {formatDate(selectedUserDetail.user.createdAt)}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-border bg-background px-4 py-3">
                      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                        Public profile
                      </p>
                      {selectedUserDetail.interview ? (
                        <Link
                          href={`/changemakers/${selectedUserDetail.interview.handle}`}
                          target="_blank"
                          className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                        >
                          Open profile
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                      ) : (
                        <p className="mt-1 text-sm text-muted-foreground">No changemaker page yet</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <Tabs defaultValue="global" className="space-y-4">
                <TabsList className="flex h-auto w-full flex-wrap justify-start gap-2 rounded-2xl border border-border bg-card p-2">
                  <TabsTrigger value="global">Global Profile</TabsTrigger>
                  <TabsTrigger value="profiles">App Profiles</TabsTrigger>
                  <TabsTrigger value="changemaker">Changemaker Profile</TabsTrigger>
                </TabsList>

                <TabsContent value="global" className="rounded-3xl border border-border bg-card p-6">
                  <div className="grid gap-5 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="admin-full-name">Full Name</Label>
                      <Input
                        id="admin-full-name"
                        value={globalForm.fullName}
                        onChange={(event) =>
                          setGlobalForm((current) => ({
                            ...current,
                            fullName: event.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Email</Label>
                      <Input value={selectedUserDetail.user.email} disabled />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="admin-phone">Phone</Label>
                      <Input
                        id="admin-phone"
                        value={globalForm.phone}
                        onChange={(event) =>
                          setGlobalForm((current) => ({
                            ...current,
                            phone: event.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="admin-location">Location</Label>
                      <Input
                        id="admin-location"
                        value={globalForm.location}
                        onChange={(event) =>
                          setGlobalForm((current) => ({
                            ...current,
                            location: event.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="admin-avatar">Avatar URL</Label>
                      <Input
                        id="admin-avatar"
                        value={globalForm.avatarUrl}
                        onChange={(event) =>
                          setGlobalForm((current) => ({
                            ...current,
                            avatarUrl: event.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="admin-dob">Date of Birth</Label>
                      <Input
                        id="admin-dob"
                        value={globalForm.dateOfBirth}
                        onChange={(event) =>
                          setGlobalForm((current) => ({
                            ...current,
                            dateOfBirth: event.target.value,
                          }))
                        }
                        placeholder="YYYY-MM-DD"
                      />
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between rounded-2xl border border-border bg-background px-4 py-4">
                    <div>
                      <p className="font-medium text-foreground">Admin access</p>
                      <p className="text-sm text-muted-foreground">
                        Gives this user access to the full superadmin workspace.
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Shield className="h-4 w-4 text-primary" />
                      <Switch
                        checked={globalForm.isAdmin}
                        onCheckedChange={(checked) =>
                          setGlobalForm((current) => ({ ...current, isAdmin: checked }))
                        }
                      />
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <Button
                      className="gap-2"
                      disabled={savingGlobal}
                      onClick={() => void handleGlobalSave()}
                    >
                      <Save className="h-4 w-4" />
                      {savingGlobal ? 'Saving...' : 'Save Global Profile'}
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="profiles" className="space-y-4">
                  {selectedUserDetail.profiles.length === 0 ? (
                    <div className="rounded-3xl border border-dashed border-border bg-card px-6 py-12 text-center text-sm text-muted-foreground">
                      This user does not have any app-specific profiles yet.
                    </div>
                  ) : (
                    selectedUserDetail.profiles.map((item) => {
                      const form = userProfileForms[item.id];

                      if (!form) return null;

                      return (
                        <div key={item.id} className="rounded-3xl border border-border bg-card p-6">
                          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <h4 className="text-lg font-semibold text-foreground">
                                  {item.appName ?? item.appSlug ?? 'Unknown app'}
                                </h4>
                                <Badge variant="outline" className="capitalize">
                                  {item.profileTypeLabel ?? item.profileTypeSlug ?? 'Profile'}
                                </Badge>
                                {form.isPrimary && (
                                  <Badge className="bg-primary text-primary-foreground">
                                    Primary
                                  </Badge>
                                )}
                              </div>
                              <p className="mt-2 text-sm text-muted-foreground">
                                Last updated {formatDate(item.updatedAt)}
                              </p>
                            </div>

                            <div className="flex items-center gap-3 rounded-2xl border border-border bg-background px-4 py-3">
                              <div>
                                <p className="text-sm font-medium text-foreground">Primary profile</p>
                                <p className="text-xs text-muted-foreground">
                                  Highlight this profile for the same app.
                                </p>
                              </div>
                              <Switch
                                checked={form.isPrimary}
                                onCheckedChange={(checked) =>
                                  setUserProfileForms((current) => ({
                                    ...current,
                                    [item.id]: {
                                      ...current[item.id],
                                      isPrimary: checked,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </div>

                          <div className="mt-5 grid gap-5 md:grid-cols-2">
                            <div className="space-y-2">
                              <Label htmlFor={`profile-title-${item.id}`}>Title</Label>
                              <Input
                                id={`profile-title-${item.id}`}
                                value={form.title}
                                onChange={(event) =>
                                  setUserProfileForms((current) => ({
                                    ...current,
                                    [item.id]: {
                                      ...current[item.id],
                                      title: event.target.value,
                                    },
                                  }))
                                }
                              />
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor={`profile-organization-${item.id}`}>Organization</Label>
                              <Input
                                id={`profile-organization-${item.id}`}
                                value={form.organization}
                                onChange={(event) =>
                                  setUserProfileForms((current) => ({
                                    ...current,
                                    [item.id]: {
                                      ...current[item.id],
                                      organization: event.target.value,
                                    },
                                  }))
                                }
                              />
                            </div>

                            <div className="space-y-2 md:col-span-2">
                              <Label htmlFor={`profile-bio-${item.id}`}>Bio</Label>
                              <Textarea
                                id={`profile-bio-${item.id}`}
                                value={form.bio}
                                onChange={(event) =>
                                  setUserProfileForms((current) => ({
                                    ...current,
                                    [item.id]: {
                                      ...current[item.id],
                                      bio: event.target.value,
                                    },
                                  }))
                                }
                                className="min-h-[140px]"
                              />
                            </div>
                          </div>

                          <div className="mt-6 flex justify-end">
                            <Button
                              className="gap-2"
                              disabled={savingProfileId === item.id}
                              onClick={() => void handleUserProfileSave(item.id)}
                            >
                              <Save className="h-4 w-4" />
                              {savingProfileId === item.id ? 'Saving...' : 'Save App Profile'}
                            </Button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </TabsContent>

                <TabsContent value="changemaker" className="rounded-3xl border border-border bg-card p-6">
                  {!selectedUserDetail.interview || !interviewForm ? (
                    <div className="rounded-2xl border border-dashed border-border px-6 py-12 text-center">
                      <p className="text-base font-medium text-foreground">
                        No changemaker profile exists yet.
                      </p>
                      <p className="mt-2 text-sm text-muted-foreground">
                        Once this user creates a changemaker profile, you will be able to edit its
                        public header here.
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-background p-5 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                            Public handle
                          </p>
                          <p className="mt-1 text-lg font-semibold text-foreground">
                            /changemakers/{selectedUserDetail.interview.handle}
                          </p>
                          <p className="mt-2 text-sm text-muted-foreground">
                            Visibility is currently{' '}
                            <span className="font-medium text-foreground">
                              {interviewForm.visibility}
                            </span>
                            .
                          </p>
                        </div>

                        <Link
                          href={`/changemakers/${selectedUserDetail.interview.handle}`}
                          target="_blank"
                          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                        >
                          Open live profile
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                      </div>

                      <div className="mt-5 grid gap-5 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="interview-display-name">Display Name</Label>
                          <Input
                            id="interview-display-name"
                            value={interviewForm.displayName}
                            onChange={(event) =>
                              setInterviewForm((current) =>
                                current
                                  ? { ...current, displayName: event.target.value }
                                  : current,
                              )
                            }
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="interview-location">Location</Label>
                          <Input
                            id="interview-location"
                            value={interviewForm.locationText}
                            onChange={(event) =>
                              setInterviewForm((current) =>
                                current
                                  ? { ...current, locationText: event.target.value }
                                  : current,
                              )
                            }
                          />
                        </div>

                        <div className="space-y-2 md:col-span-2">
                          <Label htmlFor="interview-tagline">Tagline</Label>
                          <Input
                            id="interview-tagline"
                            value={interviewForm.tagline}
                            onChange={(event) =>
                              setInterviewForm((current) =>
                                current ? { ...current, tagline: event.target.value } : current,
                              )
                            }
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="interview-photo-url">Photo URL</Label>
                          <Input
                            id="interview-photo-url"
                            value={interviewForm.photoUrl}
                            onChange={(event) =>
                              setInterviewForm((current) =>
                                current ? { ...current, photoUrl: event.target.value } : current,
                              )
                            }
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="interview-video-url">Intro Video URL</Label>
                          <Input
                            id="interview-video-url"
                            value={interviewForm.introVideoUrl}
                            onChange={(event) =>
                              setInterviewForm((current) =>
                                current
                                  ? { ...current, introVideoUrl: event.target.value }
                                  : current,
                              )
                            }
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="interview-video-kind">Intro Video Type</Label>
                          <Select
                            value={interviewForm.introVideoKind}
                            onValueChange={(value) =>
                              setInterviewForm((current) =>
                                current ? { ...current, introVideoKind: value } : current,
                              )
                            }
                          >
                            <SelectTrigger id="interview-video-kind">
                              <SelectValue placeholder="Select a video type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="embed">Embed</SelectItem>
                              <SelectItem value="upload">Upload</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="interview-visibility">Visibility</Label>
                          <Select
                            value={interviewForm.visibility}
                            onValueChange={(value) =>
                              setInterviewForm((current) =>
                                current ? { ...current, visibility: value } : current,
                              )
                            }
                          >
                            <SelectTrigger id="interview-visibility">
                              <SelectValue placeholder="Select visibility" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="draft">Draft</SelectItem>
                              <SelectItem value="public">Public</SelectItem>
                              <SelectItem value="unlisted">Unlisted</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2 md:col-span-2">
                          <Label htmlFor="interview-focus-areas">Focus Areas</Label>
                          <Input
                            id="interview-focus-areas"
                            value={interviewForm.focusAreas}
                            onChange={(event) =>
                              setInterviewForm((current) =>
                                current
                                  ? { ...current, focusAreas: event.target.value }
                                  : current,
                              )
                            }
                            placeholder="Education, Health, Sustainability"
                          />
                        </div>

                        <div className="space-y-2 md:col-span-2">
                          <Label htmlFor="interview-summary">Summary</Label>
                          <Textarea
                            id="interview-summary"
                            value={interviewForm.summary}
                            onChange={(event) =>
                              setInterviewForm((current) =>
                                current ? { ...current, summary: event.target.value } : current,
                              )
                            }
                            className="min-h-[180px]"
                          />
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between rounded-2xl border border-border bg-background px-4 py-4">
                        <div>
                          <p className="font-medium text-foreground">Featured changemaker</p>
                          <p className="text-sm text-muted-foreground">
                            Surface this profile more prominently in listings.
                          </p>
                        </div>
                        <Switch
                          checked={interviewForm.isFeatured}
                          onCheckedChange={(checked) =>
                            setInterviewForm((current) =>
                              current ? { ...current, isFeatured: checked } : current,
                            )
                          }
                        />
                      </div>

                      <div className="mt-6 flex justify-end">
                        <Button
                          className="gap-2"
                          disabled={savingInterview}
                          onClick={() => void handleInterviewSave()}
                        >
                          <Save className="h-4 w-4" />
                          {savingInterview ? 'Saving...' : 'Save Changemaker Profile'}
                        </Button>
                      </div>
                    </>
                  )}
                </TabsContent>
              </Tabs>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
