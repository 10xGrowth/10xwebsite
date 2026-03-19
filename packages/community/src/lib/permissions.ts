import type { PostType } from "@platform/db";

// Which post types each profile type can create
const PROFILE_TYPE_PERMISSIONS: Record<string, PostType[]> = {
  entrepreneur: ["knowledge", "story", "idea", "event", "job", "internship", "solution"],
  investor:     ["knowledge", "story", "idea", "event", "fellowship", "investment"],
  student:      ["knowledge", "story", "idea", "event", "internship", "learning"],
  professional: ["knowledge", "story", "idea", "event", "job", "problem"],
};

// All types any user can create (fallback when no profile type)
const DEFAULT_ALLOWED: PostType[] = ["knowledge", "story", "idea", "event"];

export function getAllowedPostTypes(profileTypeSlug: string | null | undefined): PostType[] {
  if (!profileTypeSlug) return DEFAULT_ALLOWED;
  return PROFILE_TYPE_PERMISSIONS[profileTypeSlug] ?? DEFAULT_ALLOWED;
}

export function canCreatePostType(profileTypeSlug: string | null | undefined, postType: PostType): boolean {
  return getAllowedPostTypes(profileTypeSlug).includes(postType);
}
