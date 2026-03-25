'use client';

import { useState, useEffect, useCallback } from "react";
import { supabase } from "./supabase";
import { useAuth } from "./use-auth";
import { useAppConfig } from "@platform/config";
import type { GlobalProfile, UserProfile, ProfileType } from "@platform/db";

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
    setProfile(data);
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
  const [profiles, setProfiles] = useState<UserProfileWithType[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProfiles = useCallback(async () => {
    if (!user) { setProfiles([]); setLoading(false); return; }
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

    setProfiles((data as any[]) || []);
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

    // Get app ID from slug
    const { data: app } = await supabase
      .from("apps")
      .select("id")
      .eq("slug", currentAppSlug)
      .single();

    if (!app) return { error: new Error("App not found") };

    // Check credits
    const { data: wallet } = await supabase
      .from("wallets")
      .select("id, balance")
      .eq("user_id", user.id)
      .maybeSingle();
    
    // Auto-create wallet if missing (safety net)
    let activeWalletId = wallet?.id;
    let balance = wallet?.balance ?? 4;

    if (!wallet) {
      const { data: newWallet } = await supabase
        .from("wallets")
        .insert({ user_id: user.id, balance: 4, plan: "free" })
        .select()
        .single();
      if (newWallet) {
        activeWalletId = newWallet.id;
        balance = 4;
        await supabase.from("wallet_transactions").insert({
          wallet_id: newWallet.id,
          amount: 4,
          type: "bonus",
          description: "Welcome credits (Free plan)",
        });
      }
    }

    if (balance < 1) {
      return { error: new Error("Insufficient credits. Please upgrade your plan.") };
    }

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

    if (insertError) return { error: insertError };

    // Deduct credit
    if (activeWalletId) {
      await supabase
        .from("wallets")
        .update({ balance: balance - 1, updated_at: new Date().toISOString() })
        .eq("id", activeWalletId);
      
      await supabase.from("wallet_transactions").insert({
        wallet_id: activeWalletId,
        amount: -1,
        type: "consumption",
        description: `Profile creation: ${input.title}`,
      });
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

  return { profiles, loading, createProfile, updateProfile, deleteProfile, refetch: fetchProfiles };
}

export function useProfileTypes() {
  const [types, setTypes] = useState<ProfileType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from("profile_types").select("*").then(({ data }) => {
      setTypes(data || []);
      setLoading(false);
    });
  }, []);

  return { types, loading };
}
