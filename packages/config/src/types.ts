import type { StaticImageData } from "next/image";

export type AppFeatureKey = "stories" | "community" | "circles" | "chat";

export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
  feature?: AppFeatureKey;
}

export interface PlatformLink {
  slug: string;
  name: string;
  domain: string;
  description: string;
}

export interface BaseFeatureConfig {
  enabled: boolean;
  route?: string;
  navLabel?: string;
  title?: string;
  description?: string;
}

export interface CommunityFeatureConfig extends BaseFeatureConfig {
  allowedPostTypes?: string[];
  allowCrossApp?: boolean;
  allowMultiImage?: boolean;
  composerTitle?: string;
  composerPlaceholder?: string;
}

export interface CirclesFeatureConfig extends BaseFeatureConfig {
  allowedCategories?: string[];
}

export interface ChatFeatureConfig extends BaseFeatureConfig {}

export interface StoriesFeatureConfig extends BaseFeatureConfig {
  allowedStoryTypes?: string[];
}

export interface AppFeaturesConfig {
  stories?: StoriesFeatureConfig;
  community?: CommunityFeatureConfig;
  circles?: CirclesFeatureConfig;
  chat?: ChatFeatureConfig;
}

export interface AppConfig {
  /** Matches the `slug` column in the `apps` DB table */
  slug: string;
  /** Display name */
  name: string;
  /** Primary domain */
  domain: string;
  /** Logo image — next/image static import or public-folder path string */
  logo: StaticImageData | string | null;
  /** Contact email */
  email: string;
  /** Authentication settings */
  auth?: {
    google?: boolean;
    github?: boolean;
    /** Show profile-type selector in signup form (default: true) */
    showProfileTypeAtSignup?: boolean;
    /** Path to redirect after email confirmation (default: '/login') */
    confirmRedirectPath?: string;
  };
  /** Navigation links */
  navLinks: NavLink[];
  /** Optional feature configuration */
  features?: AppFeaturesConfig;
  /** Restricted profile types for this app (slugs) */
  allowedProfileTypes?: string[];
}
