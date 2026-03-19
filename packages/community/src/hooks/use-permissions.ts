'use client';

import { useUserProfiles } from '@platform/auth';
import { getAllowedPostTypes, canCreatePostType } from '../lib/permissions';
import type { PostType } from '@platform/db';

export function usePermissions() {
  const { profiles } = useUserProfiles();
  const primaryProfile = profiles?.find((p) => p.isPrimary) ?? profiles?.[0];

  const profileTypeSlug = (primaryProfile as any)?.profile_type?.slug ?? null;

  return {
    allowedPostTypes: getAllowedPostTypes(profileTypeSlug),
    canCreate: (postType: PostType) => canCreatePostType(profileTypeSlug, postType),
    profileTypeSlug,
  };
}
