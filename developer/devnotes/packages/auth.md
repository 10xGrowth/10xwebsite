---
title: "@platform/auth"
section: "Packages"
order: 1
---

# @platform/auth

Authentication, user profiles, and wallet management. Uses Supabase Auth with email/password.

**Location:** `packages/auth/src/`
**Import:** `@platform/auth`

## Components (16)

| Component | Purpose |
|-----------|---------|
| `Login` | Email/password login form with error handling |
| `Signup` | Registration with profile type selection, creates global_profiles + user_app_memberships |
| `ForgotPassword` | Password recovery request form |
| `ResetPassword` | Password reset with token |
| `Profile` | View/edit user profile |
| `Dashboard` | Auth-state dashboard wrapper |
| `AuthLayout` | Auth page wrapper with logo + copyright from `useAppConfig()` |
| `AuthProvider` | React context provider wrapping AuthSyncProvider + QueryClientProvider |
| `AuthSyncProvider` | Syncs auth state across tabs/windows |
| `Pricing` | Subscription plan display and selection |
| `ProfileSwitcher` | Switch between multiple user profiles (per app + profile type) |
| `ProfileManager` | Full profile management (create, edit, delete profiles) |
| `ProfileOnboarding` | Onboarding flow for new users creating their first profile |
| `SocialAuth` | OAuth / social login buttons |
| `UserMenu` | Dropdown user menu (avatar, name, links) |
| `WalletView` | Display/manage wallet balance and credits |

## Hooks (3)

### `useAuth()`
Returns: `{ user, loading, signOut }`
Current Supabase auth session state. Uses `onAuthStateChange` (fires `INITIAL_SESSION` immediately from cache) as the sole auth source — no separate `getSession()` call. This ensures `loading` is resolved on the first render cycle rather than after an async round-trip.

### `useGlobalProfile()` / `useUserProfiles()` / `useProfileTypes()`
- `useGlobalProfile()` — Read/update global profile (full_name, phone, avatar_url, date_of_birth, location)
- `useUserProfiles({ allApps? })` — Read/create/update/delete app-scoped user profiles
  - Returns: `profiles, loading, activeProfile, activeProfileId, setActiveProfileId, createProfile, updateProfile, deleteProfile, refetch`
  - Scoped by `useAppConfig().slug`
  - Persists active profile selection to localStorage
  - Handles credit deduction for profile creation
  - Guards against fetching until `currentAppSlug` is available (prevents empty result set on mount)
  - Uses functional state updater for `activeProfileId` to avoid re-fetch loop (callback deps: `user`, `currentAppSlug`, `allApps` only)
- `useProfileTypes()` — Fetch available profile type definitions

### `useWallet()`
Returns: wallet balance, transactions, loading state.

## Auth Flow

1. **Signup**: User registers with email/password → Supabase creates auth user → app creates `global_profiles` row + `user_app_memberships` entry
2. **Login**: Supabase verifies credentials → session stored in browser → `useAuth()` provides user object
3. **Profile**: All reads/writes use app slug from `useAppConfig()` — no hardcoded defaults

## Config Files

- `constants.ts` — Auth-related constants (TYPE_ICONS, TYPE_COLORS, PROFILE_TYPE_OPTIONS)
- `supabase.ts` — Supabase browser client instance

## Re-exported from `@platform/config`

- `SUBSCRIPTION_PLANS` — Plan tier definitions (free, pro, enterprise)
- `getBillingRules(plan)` — Get billing rules for a subscription plan

## Profile Types (8)

| Type | Icon |
|------|------|
| entrepreneur | Lightbulb |
| investor | TrendingUp |
| student | GraduationCap |
| professional | Briefcase |
| volunteer | Heart |
| organizer | Users |
| donor | HandHeart |
| ngo | Building |
