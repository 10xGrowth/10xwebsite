import type { PostType } from "@platform/db";

// All types requested by the user
const ALL_TYPES: PostType[] = [
  "knowledge", "story", "idea", "event", "job", 
  "internship", "fellowship", "investment", 
  "solution", "learning", "problem"
];

// Which post types each profile type can create
// We're enabling all types for everyone as requested.
const PROFILE_TYPE_PERMISSIONS: Record<string, PostType[]> = {
  entrepreneur: ALL_TYPES,
  investor:     ALL_TYPES,
  student:      ALL_TYPES,
  professional: ALL_TYPES,
};

// All types any user can create (fallback when no profile type)
const DEFAULT_ALLOWED: PostType[] = ALL_TYPES;

export function getAllowedPostTypes(profileTypeSlug: string | null | undefined, plan: string = 'free'): PostType[] {
  if (!profileTypeSlug) return DEFAULT_ALLOWED;
  
  // Investor on Free plan cannot create any community posts
  if (profileTypeSlug === 'investor' && plan === 'free') {
    return [];
  }

  return PROFILE_TYPE_PERMISSIONS[profileTypeSlug] ?? DEFAULT_ALLOWED;
}

export function canCreatePostType(profileTypeSlug: string | null | undefined, postType: PostType, plan: string = 'free'): boolean {
  return getAllowedPostTypes(profileTypeSlug, plan).includes(postType);
}

