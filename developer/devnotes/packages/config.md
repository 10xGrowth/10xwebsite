---
title: "@platform/config"
section: "Packages"
order: 3
---

# @platform/config

App identity and feature flag system. Every shared package uses `useAppConfig()` instead of hardcoded slugs.

**Location:** `packages/config/src/`
**Import:** `@platform/config`

## AppConfig Interface

```typescript
interface AppConfig {
  slug: string;          // "10xgrowth" | "sasarjan" | "sevapremi"
  name: string;          // Display name
  domain: string;        // "10xgrowth.com"
  logo: string;          // Logo path or icon name
  email: string;         // Contact email
  features: AppFeaturesConfig;
  navLinks: NavLink[];
}
```

## Feature System

Each feature has an `enabled` boolean + type-specific config:

| Feature | Config Type | Key Fields |
|---------|------------|------------|
| `community` | `CommunityFeatureConfig` | route, allowedPostTypes, allowCrossApp, allowMultiImage, composerTitle, composerPlaceholder |
| `circles` | `CirclesFeatureConfig` | route, allowedCategories |
| `chat` | `ChatFeatureConfig` | route |
| `stories` | `StoriesFeatureConfig` | route |

## Context & Hook

```tsx
// In app layout.tsx:
<AppConfigProvider config={appConfig}>
  {children}
</AppConfigProvider>

// In any component:
const { slug, name, features } = useAppConfig();
```

## PLATFORMS Constant

Array of all 3 apps with slug, name, domain. Used for cross-app features.

## Billing Config

Subscription plan tiers and billing rules:

| Export | Purpose |
|--------|---------|
| `SUBSCRIPTION_PLANS` | Plan definitions (free, pro, enterprise) |
| `BILLING_CONFIG` | Full billing configuration object |
| `getBillingRules(plan)` | Get limits and rules for a plan tier |
| `PlanLimit` / `BillingRules` | TypeScript types for billing |

## Utility Functions

| Function | Purpose |
|----------|---------|
| `isFeatureEnabled(config, feature)` | Check if a feature is active |
| `getFeatureConfig(config, feature)` | Get feature-specific config |
| `getFeatureRoute(config, feature)` | Get URL path for feature |
| `getVisibleNavLinks(config)` | Filter nav links by enabled features |
| `isFeatureRoute(config, path)` | Check if URL belongs to a feature |

## NavLink Type

```typescript
interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];  // For dropdown menus
  feature?: AppFeatureKey; // Auto-hidden if feature disabled
}
```
