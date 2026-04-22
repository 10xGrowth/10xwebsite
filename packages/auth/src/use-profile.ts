'use client';

import { useState, useEffect, useCallback } from "react";
import { supabase } from "./supabase";
import { useAuth } from "./use-auth";
import { useAppConfig } from "@platform/config";
import type { GlobalProfile, UserProfile, ProfileType } from "@platform/db";
import { getBillingRules } from "./constants";

export function useGlobalProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<GlobalProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = useCallback(async () => {
    if (!user) { setProfile(null); setLoading(false); return; }
    setLoading(true);
    const { data } = await supabase
      .from("global_profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    const mapped = data ? {
      id: data.id,
      fullName: data.full_name,
      email: data.email,
      phone: data.phone,
      avatarUrl: data.avatar_url,
      dateOfBirth: data.date_of_birth,
      location: data.location,
      isAdmin: data.is_admin,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    } as GlobalProfile : null;
    
    setProfile(mapped);
    setLoading(false);
  }, [user]);

  useEffect(() => { fetchProfile(); }, [fetchProfile]);

  const updateProfile = async (updates: Partial<Pick<GlobalProfile, "fullName" | "phone" | "avatarUrl" | "dateOfBirth" | "location">>) => {
    if (!user) return;
    const payload: Record<string, unknown> = {};
    if (updates.fullName !== undefined) payload.full_name = updates.fullName;
    if (updates.phone !== undefined) payload.phone = updates.phone;
    if (updates.avatarUrl !== undefined) payload.avatar_url = updates.avatarUrl;
    if (updates.dateOfBirth !== undefined) payload.date_of_birth = updates.dateOfBirth;
    if (updates.location !== undefined) payload.location = updates.location;
    payload.updated_at = new Date().toISOString();

    const { error } = await supabase
      .from("global_profiles")
      .update(payload)
      .eq("id", user.id);
    if (!error) await fetchProfile();
    return { error };
  };

  return { profile, loading, updateProfile, refetch: fetchProfile };
}

export type UserProfileWithType = UserProfile & {
  profile_type: ProfileType;
  app?: { id: string; slug: string; name: string };
};

export function useUserProfiles(options?: { allApps?: boolean }) {
  const { slug: currentAppSlug } = useAppConfig();
  const { user } = useAuth();
  const [activeProfileId, setActiveProfileIdState] = useState<string | null>(null);
  const [profiles, setProfiles] = useState<UserProfileWithType[]>([]);
  const [loading, setLoading] = useState(true);

  // Load from localStorage (fast) or auth metadata (cross-device) on mount
  useEffect(() => {
    if (!user || !currentAppSlug) return;
    const lsKey = `active_profile_${user.id}_${currentAppSlug}`;
    const fromLS = localStorage.getItem(lsKey);
    if (fromLS) {
      setActiveProfileIdState(fromLS);
    } else {
      // Fall back to auth metadata (persisted across devices)
      const fromMeta = (user.user_metadata as Record<string, string> | undefined)?.[`active_profile_${currentAppSlug}`];
      if (fromMeta) setActiveProfileIdState(fromMeta);
    }
  }, [user, currentAppSlug]);

  const setActiveProfileId = (id: string) => {
    setActiveProfileIdState(id);
    if (user && currentAppSlug) {
      const lsKey = `active_profile_${user.id}_${currentAppSlug}`;
      localStorage.setItem(lsKey, id);
      // Persist to auth metadata for cross-device sync (fire-and-forget)
      supabase.auth.updateUser({ data: { [`active_profile_${currentAppSlug}`]: id } });
    }
  };

  const fetchProfiles = useCallback(async () => {
    if (!user) { setProfiles([]); setLoading(false); return; }
    // Wait until slug is available when filtering by app
    if (!options?.allApps && !currentAppSlug) return;
    setLoading(true);

    let query = supabase
      .from("user_profiles")
      .select(`
        *,
        profile_type:profile_types(*),
        app:apps!inner(id, slug, name)
      `)
      .eq("user_id", user.id);

    // If not allApps, filter by current app slug
    if (!options?.allApps) {
      query = query.eq("apps.slug", currentAppSlug);
    }

    const { data } = await query;
    const profilesData = ((data as any[]) || []).map(p => ({
      ...p,
      userId: p.user_id,
      appId: p.app_id,
      profileTypeId: p.profile_type_id,
      isPrimary: p.is_primary,
      createdAt: p.created_at,
      updatedAt: p.updated_at,
    })) as UserProfileWithType[];
    
    setProfiles(profilesData);

    // Use functional updater to avoid including activeProfileId in deps (prevents re-fetch loop)
    setActiveProfileIdState(prev => {
      if (!prev && profilesData.length > 0) {
        const primary = profilesData.find((p: any) => p.isPrimary) ?? profilesData[0];
        return primary?.id ?? null;
      }
      return prev;
    });

    setLoading(false);
  }, [user, currentAppSlug, options?.allApps]);

  useEffect(() => { fetchProfiles(); }, [fetchProfiles]);

  const createProfile = async (input: {
    profileTypeId: string;
    title: string;
    bio?: string;
    organization?: string;
    metadata?: Record<string, unknown>;
    isPrimary?: boolean;
  }) => {
    if (!user) return { error: new Error("Not authenticated") };

    // 1. Get app ID from slug
    const { data: app } = await supabase
      .from("apps")
      .select("id")
      .eq("slug", currentAppSlug)
      .single();

    if (!app) return { error: new Error("App not found") };

    // 2. Get profile type details to determine cost
    const { data: profileType } = await supabase
      .from("profile_types")
      .select("slug")
      .eq("id", input.profileTypeId)
      .single();

    // 3. Resolve billing rules based on the type being created
    const rules = getBillingRules(profileType?.slug);
    const cost = rules.costs.profile;

    // 3. Enforce billing via API (Server-side CreditManager)
    const billingRes = await fetch("/api/billing/action", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: user.id,
        action: "CREATE_PROFILE",
        description: `Profile creation: ${input.title} (${profileType?.slug})`,
      }),
    });

    const billingData = await billingRes.json();
    if (!billingRes.ok || !billingData.success) {
      return { error: new Error(billingData.reason || "Billing enforcement failed") };
    }

    // 4. Create the profile (Now that billing is authorized and deducted)
    const { error: insertError } = await supabase.from("user_profiles").insert({
      user_id: user.id,
      app_id: app.id,
      profile_type_id: input.profileTypeId,
      title: input.title,
      bio: input.bio || null,
      organization: input.organization || null,
      metadata: input.metadata || null,
      is_primary: input.isPrimary || false,
    });

    if (insertError) {
      // NOTE: In a perfect world, we'd refund credits here if insertion fails.
      // But for V1 "Fake/Extension", we'll keep it simple.
      return { error: insertError };
    }


    await fetchProfiles();
    return { error: null };
  };

  const updateProfile = async (profileId: string, updates: {
    title?: string;
    bio?: string;
    organization?: string;
    metadata?: Record<string, unknown>;
    isPrimary?: boolean;
  }) => {
    const payload: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (updates.title !== undefined) payload.title = updates.title;
    if (updates.bio !== undefined) payload.bio = updates.bio;
    if (updates.organization !== undefined) payload.organization = updates.organization;
    if (updates.metadata !== undefined) payload.metadata = updates.metadata;
    if (updates.isPrimary !== undefined) payload.is_primary = updates.isPrimary;

    const { error } = await supabase
      .from("user_profiles")
      .update(payload)
      .eq("id", profileId);
    if (!error) await fetchProfiles();
    return { error };
  };

  const deleteProfile = async (profileId: string) => {
    const { error } = await supabase
      .from("user_profiles")
      .delete()
      .eq("id", profileId);
    if (!error) await fetchProfiles();
    return { error };
  };

  const activeProfile = profiles.find(p => p.id === activeProfileId) ?? profiles.find(p => p.isPrimary) ?? profiles[0];

  return { 
    profiles, 
    loading, 
    activeProfile,
    activeProfileId,
    setActiveProfileId,
    createProfile, 
    updateProfile, 
    deleteProfile, 
    refetch: fetchProfiles 
  };
}

export interface CategorySummary {
  id: string;
  slug: string;
  label: string;
  icon: string | null;
  color: string | null;
}

export function useUserCategories(ids: string[]) {
  const [categories, setCategories] = useState<CategorySummary[]>([]);
  const [loading, setLoading] = useState(false);
  const key = ids.slice().sort().join(',');

  useEffect(() => {
    if (!ids.length) { setCategories([]); return; }
    setLoading(true);
    supabase
      .from('categories')
      .select('id, slug, label, icon, color')
      .in('id', ids)
      .then(({ data }) => { setCategories((data as CategorySummary[]) || []); setLoading(false); });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return { categories, loading };
}

export function useProfileTypes() {
  const { allowedProfileTypes } = useAppConfig();
  const [types, setTypes] = useState<ProfileType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from("profile_types").select("*").then(({ data }) => {
      let filtered = data || [];
      if (allowedProfileTypes && allowedProfileTypes.length > 0) {
        filtered = filtered.filter(t => allowedProfileTypes.includes(t.slug));
      }
      setTypes(filtered);
      setLoading(false);
    });
  }, [allowedProfileTypes]);

  return { types, loading };
}
