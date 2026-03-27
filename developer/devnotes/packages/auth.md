---
title: "@platform/auth"
section: "Packages"
order: 1
---

# @platform/auth

Authentication, user profiles, and wallet management. Uses Supabase Auth with email/password.

**Location:** `packages/auth/src/`
**Import:** `@platform/auth`

## Components (10)

| Component | Purpose |
|-----------|---------|
| `Login` | Email/password login form with error handling |
| `Signup` | Registration with profile type selection, creates global_profiles + user_app_memberships |
| `ForgotPassword` | Password recovery request form |
| `ResetPassword` | Password reset with token |
| `Profile` | View/edit user profile |
| `Dashboard` | Auth-state dashboard wrapper |
| `AuthLayout` | Auth page wrapper with logo + copyright from `useAppConfig()` |
| `ProfileSwitcher` | Switch between multiple user profiles (per app + profile type) |
| `UserMenu` | Dropdown user menu (avatar, name, links) |
| `WalletView` | Display/manage wallet balance and credits |

## Hooks (3)

### `useAuth()`
Returns: `{ user, session, loading, signOut }`
Current Supabase auth session state.

### `useGlobalProfile()` / `useUserProfiles()`
- `useGlobalProfile()` — Read/update global profile (full_name, phone, avatar_url, date_of_birth, location)
- `useUserProfiles({ allApps? })` — Read/create/update/delete app-scoped user profiles
  - Returns: `profiles, loading, activeProfile, activeProfileId, setActiveProfileId, createProfile, updateProfile, deleteProfile`
  - Scoped by `useAppConfig().slug`
  - Persists active profile selection to localStorage
  - Handles credit deduction for profile creation

### `useWallet()`
Returns: wallet balance, transactions, loading state.

## Auth Flow

1. **Signup**: User registers with email/password → Supabase creates auth user → app creates `global_profiles` row + `user_app_memberships` entry
2. **Login**: Supabase verifies credentials → session stored in browser → `useAuth()` provides user object
3. **Profile**: All reads/writes use app slug from `useAppConfig()` — no hardcoded defaults

## Config Files

- `billing-config.ts` — Billing plan tiers (free, pro, enterprise)
- `constants.ts` — Auth-related constants
- `supabase.ts` — Supabase browser client instance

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
