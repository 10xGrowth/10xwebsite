'use client';

import { useEffect, ReactNode } from "react";
import { supabase } from "./supabase";
import { useAppConfig } from "@platform/config";

interface AuthSyncProviderProps {
  children: ReactNode;
}

export function AuthSyncProvider({ children }: AuthSyncProviderProps) {
  const { slug: appSlug } = useAppConfig();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user && (event === 'SIGNED_IN' || event === 'INITIAL_SESSION')) {
        const user = session.user;
        
        try {
          // 0. Extract metadata (handling Google specific 'picture' field)
          const metadata = user.user_metadata || {};
          const avatarUrl = metadata.avatar_url || metadata.picture || metadata.image || null;
          const fullName = metadata.full_name || metadata.name || user.email?.split('@')[0] || "User";

          // 1. Sync Global Profile
          const { data: existingProfile, error: profileFetchError } = await supabase
            .from("global_profiles")
            .select("id, full_name, avatar_url")
            .eq("id", user.id)
            .single();

          if (profileFetchError && profileFetchError.code === "PGRST116") {
            // Profile doesn't exist, create it
            const { error: upsertError } = await supabase.from("global_profiles").upsert({
              id: user.id,
              full_name: fullName,
              email: user.email!,
              avatar_url: avatarUrl,
            });
            if (upsertError) {
              console.error("[AuthSync] Error creating global profile:", upsertError.message, upsertError.details);
            }
          } else if (existingProfile) {
            // Sync: Update name or avatar if they are missing or out of sync with provider
            const updates: Record<string, any> = {};
            
            // Sync avatar if it changed or is missing
            if (avatarUrl && (!existingProfile.avatar_url || existingProfile.avatar_url !== avatarUrl)) {
              updates.avatar_url = avatarUrl;
            }
            
            // Sync name if it's currently a placeholder or missing
            const isPlaceholder = !existingProfile.full_name || 
                                 existingProfile.full_name === "User" || 
                                 existingProfile.full_name === "User Name" || 
                                 existingProfile.full_name === "Not set";
                                 
            if (fullName && (isPlaceholder || (fullName !== "User" && existingProfile.full_name === "User"))) {
              updates.full_name = fullName;
            }

            if (Object.keys(updates).length > 0) {
              await supabase
                .from("global_profiles")
                .update(updates)
                .eq("id", user.id);
            }
          }

          // 2. Sync App Membership
          const { data: app, error: appError } = await supabase
            .from("apps")
            .select("id")
            .eq("slug", appSlug)
            .single();

          if (app && !appError) {
            const { data: existingMembership, error: membershipError } = await supabase
              .from("user_app_memberships")
              .select("id")
              .eq("user_id", user.id)
              .eq("app_id", app.id)
              .single();

            if (membershipError && membershipError.code === "PGRST116") {
              // Membership doesn't exist, create it
              const { error: insertError } = await supabase.from("user_app_memberships").insert({
                user_id: user.id,
                app_id: app.id,
              });
              if (insertError) {
                console.error("[AuthSync] Error creating app membership:", insertError.message, insertError.details);
              }
            }
          } else if (appError && appError.code !== "PGRST116") {
            console.error("[AuthSync] Error fetching app:", appError.message, appError.details);
          }
        } catch (err) {
          console.error("[AuthSync] Unexpected error during synchronization:", err);
        }
      }
    });

    return () => subscription.unsubscribe();
  }, [appSlug]);

  return <>{children}</>;
}
