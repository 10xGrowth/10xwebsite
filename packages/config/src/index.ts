export {
  type AppConfig,
  type AppFeatureKey,
  type AppFeaturesConfig,
  type BaseFeatureConfig,
  type ChatFeatureConfig,
  type CirclesFeatureConfig,
  type CommunityFeatureConfig,
  type NavLink,
  type PlatformLink,
  type StoriesFeatureConfig,
} from "./types";
export { AppConfigProvider, useAppConfig } from "./context";

import { PlatformLink } from "./types";

export const PLATFORMS: PlatformLink[] = [
  {
    slug: "10xgrowth",
    name: "10xGrowth",
    domain: "10xgrowth.com",
    description: "Your partner in sustainable, scalable B2B growth.",
  },
  {
    slug: "sasarjan",
    name: "SaSarjan",
    domain: "sasarjan.com",
    description: "An ecosystem for entrepreneurs and changemakers.",
  },
  {
    slug: "sevapremi",
    name: "SevaPremi",
    domain: "sevapremi.com",
    description: "Impact-driven platform for social change.",
  },
];
export {
  getFeatureConfig,
  getFeatureRoute,
  getVisibleNavLinks,
  isFeatureEnabled,
  isFeatureRoute,
} from "./features";
export { 
  SUBSCRIPTION_PLANS, 
  BILLING_CONFIG, 
  getBillingRules,
  type PlanLimit,
  type BillingRules 
} from "./billing-config";

