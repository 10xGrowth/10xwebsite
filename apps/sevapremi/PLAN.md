# SevaPremi.com — Full Product Plan

> Collective action platform where communities form "Circles" around social causes with milestones, members, and funds.

**Brand:** Warm orange (#E85D26) + deep teal (#0D7377), light theme, Poppins headings
**App slug:** `sevapremi` | Port: 3002 | Domain: sevapremi.com
**Stack:** Next.js 15, Supabase, Drizzle ORM, Tailwind v3, shadcn/ui, TanStack Query

---

## Phase 0 — App Scaffold ✅ DONE

- [x] Copied `apps/sasarjan/` → `apps/sevapremi/`
- [x] `src/config.ts`: slug, domain, navLinks (Home, Circles, Community, About)
- [x] `globals.css`: SevaPremi brand colors + Poppins font
- [x] `layout.tsx`: metadata, OG tags, Google Fonts
- [x] `next.config.ts`: transpiles `@platform/circles` + all packages
- [x] `tailwind.config.ts`: `seva-primary`, `seva-secondary` tokens
- [x] `Navbar.tsx` + `Footer.tsx`: app-branded, uses `useAppConfig()`
- [x] Removed all sasarjan-specific pages and components

---

## Phase 1A — Circle Data Model + Schema ✅ DONE

### DB Tables (in `packages/db/src/schema.ts`)
- [x] `circles` — id, appId, creatorId, title, description, category, status, location, state, city, targetMembers, imageUrl, metadata
- [x] `circle_memberships` — circleId, userId, role (creator/admin/member)
- [x] `circle_milestones` — circleId, title, description, targetDate, status, sortOrder
- [x] `circle_funds` — circleId, targetAmount, raisedAmount, currency, isActive
- [x] `donations` — circleId, userId, amount, razorpayOrderId, razorpayPaymentId, status
- [x] `user_points` — userId, appId, action, points, referenceId

### Enums & Schemas
- [x] `circleCategoryEnum`: environment, education, health, sanitation, womens_empowerment, rural_development
- [x] `circleStatusEnum`: draft, active, completed, archived
- [x] `circleMemberRoleEnum`: creator, admin, member
- [x] `milestoneStatusEnum`: pending, in_progress, completed
- [x] `profileTypeEnum` extended: volunteer, organizer, donor, ngo
- [x] `circle_update` added to POST_TYPES
- [x] Zod schemas: insertCircle, updateCircle, insertCircleMembership, insertCircleMilestone, etc.

### @platform/circles Package ✅ DONE
- [x] Server actions: `circle-actions.ts`, `membership-actions.ts`, `milestone-actions.ts`
- [x] Client hooks: `use-circles.ts`, `use-circle-detail.ts`, `use-my-circles.ts`
- [x] Components: `CircleCard`, `CircleFeed`, `CircleDetail`, `CreateCircle`, `MilestoneTracker`, `JoinCircleButton`
- [x] `categories.ts` lib: 6 categories with icons and labels
- [x] Barrel exports: `index.ts` (client) + `server.ts` (actions)

---

## Phase 1B — Seed Data ✅ DONE

- [x] `sevapremi` entry in `packages/db/src/seed.ts`
- [x] 4 profile types: volunteer, organizer, donor, ngo
- [x] Post type permissions for new profile types
- [x] 4 demo users with global_profiles, user_profiles, app_memberships
- [x] 4 demo circles:
  1. "Vegan Auroville" — Health, Priya, 3 members, 4 milestones
  2. "100 Smoke-Free Lives" — Health, Karthik, 3 members, 4 milestones, 2 update posts
  3. "Accident-Free Auroville" — Rural Dev, Ananya, 2 members, 4 milestones, fund ₹50K/₹12.5K
  4. "Zero Waste Girivalam" — Environment, Meera, 4 members, 4 milestones, fund ₹1L/₹35K, 3 update posts

---

## Phase 1C — App Routes ✅ DONE

- [x] `/` — Landing page (Hero, HowItWorks, FeaturedCircles, About, CTA)
- [x] `/circles` — Browse page with CircleFeed (filters: category, location, status)
- [x] `/circles/create` — Create form with AI draft section
- [x] `/circles/[id]` — Circle detail (milestones, members, fund sidebar, join button)
- [x] `/dashboard/my-circles` — User's circles with role badges
- [x] Updated `use-dashboard-menu.ts` to include "My Circles"
- [x] Custom `DashboardContent.tsx` with circle stats and quick actions

---

## Phase 1D — AI Co-Creator ✅ DONE

- [x] `/api/circles/ai-draft/route.ts` — structured LLM call → returns JSON circle draft
- [x] `/api/chat/route.ts` — system prompt scoped to SevaPremi context
- [x] `getProvider` exported from `@platform/llm/server`

---

## Phase 1 — Build Verification ✅ DONE

- [x] `pnpm turbo run build --filter=sevapremi-website` — **PASSES** (18 routes, ~50s)
- [x] `pnpm turbo run build --filter=10xgrowth-website` — **PASSES** (unchanged)

---

## Phase 1 — Remaining (Do These First)

- [ ] `pnpm db:push` — push schema to test database (creates all 6 new tables)
- [ ] `pnpm db:seed` — populate sevapremi app + demo circles
- [ ] Copy `.env.local` vars to `.env.production` for sevapremi
- [ ] `pnpm db:push:prod` + `pnpm db:seed:prod` — sync production database
- [ ] Manual testing:
  - [ ] Browse circles page loads
  - [ ] Circle detail page loads with milestones + members
  - [ ] Join circle (auth-aware)
  - [ ] Create circle with AI draft
  - [ ] Dashboard → My Circles shows user's circles
- [ ] Extend `usePosts` in `@platform/community` to accept optional `circleId` filter
  - Purpose: circle activity feed on the detail page showing `circle_update` posts for that circle

---

## Phase 2A — Razorpay Payments

Goal: Users can donate to circles that have a fund target.

### Tasks
- [ ] Install `razorpay` package in sevapremi app
- [ ] Add `RAZORPAY_KEY_ID` + `RAZORPAY_KEY_SECRET` to `.env.local` + `.env.production`
- [ ] `/api/payments/create-order/route.ts` — create Razorpay order, return orderId + amount
- [ ] `/api/payments/verify/route.ts` — verify signature, insert into `donations` table, update `circle_funds.raisedAmount`
- [ ] `/api/payments/webhook/route.ts` — handle async Razorpay events (payment.captured, payment.failed)
- [ ] `DonateButton.tsx` component — opens Razorpay checkout modal
- [ ] Show donation history in `/dashboard/my-donations`
- [ ] Update fund progress bar in `CircleCard` + `CircleDetail` after donation

---

## Phase 2B — Points System

Goal: Reward participation with points shown on profile/leaderboard.

### Point Actions & Values
| Action | Points |
|---|---|
| circle_created | 50 |
| circle_joined | 10 |
| update_posted | 20 |
| milestone_completed | 30 |
| donation_made | 1 per ₹10 donated |

### Tasks
- [ ] `award-points.ts` server utility in `apps/sevapremi/src/lib/`
- [ ] Call `awardPoints()` inside each relevant server action (circle-actions, membership-actions, milestone-actions, payments/verify)
- [ ] `/dashboard/my-points` page — shows points history with action labels
- [ ] Points total shown in dashboard sidebar/header
- [ ] Basic leaderboard at `/leaderboard` — top 10 users by points for `sevapremi` appId

---

## Phase 2C — Location Filtering

Goal: Let users find circles near them (state/city).

### Tasks
- [ ] Add `INDIA_STATES` constant + `getCitiesForState()` in `apps/sevapremi/src/lib/locations.ts`
- [ ] State dropdown → city dropdown (dependent select) in `CircleFeed.tsx`
- [ ] Update `useCircles` hook to accept `state` + `city` filters
- [ ] Update circle creation form to include state/city fields (currently free-text location)
- [ ] "Near Me" button using browser Geolocation API → reverse geocode to state/city

---

## Phase 3 — Engagement & Retention (After Validation)

### 3A — Photo Proof in Updates
- [ ] Supabase Storage bucket: `circle-updates`
- [ ] File upload in `CreatePost.tsx` for `circle_update` type
- [ ] Display images in circle activity feed

### 3B — Voice Input (Mobile-first)
- [ ] Web Speech API → transcript → pre-fill circle create form
- [ ] Microphone button on create form (mobile only, behind feature check)

### 3C — Translation
- [ ] `next-intl` setup for sevapremi app
- [ ] "Translate" button on circle description → LLM translate to selected language
- [ ] Support: English, Hindi, Tamil, Telugu, Kannada

### 3D — AI Execution Coach
- [ ] Cron job (Vercel Cron or external) every 7 days
- [ ] For each active circle with no recent update: LLM generates a nudge message
- [ ] Deliver via email (Resend) or in-app notification

### 3E — Advanced Gamification
- [ ] Levels: Seedling → Sapling → Tree → Forest (based on total points)
- [ ] Badges: "First Circle", "10 Members", "Milestone Champion", "Top Donor"
- [ ] `/leaderboard` full page with filters (category, state, all-time/this-month)

---

## Phase 4 — Vercel Deployment

- [ ] Create new Vercel project for sevapremi
- [ ] Settings:
  - Root Directory: `apps/sevapremi`
  - Framework Preset: Next.js
  - Build/Output/Install: **all defaults** (same as sasarjan pattern)
- [ ] Add env vars: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `DATABASE_URL`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`
- [ ] Point `sevapremi.com` domain to Vercel project
- [ ] Verify build passes on Vercel CI

---

## Architecture Notes

- Circles are NOT posts — own tables (circle_memberships, circle_milestones, circle_funds)
- Circle *activity updates* reuse the posts table via `circle_update` post type
- Fund amounts stored in **paise** (smallest unit) to avoid float precision issues
- `@platform/circles` follows same pattern as `@platform/community`:
  - Client hooks → Supabase JS (subject to RLS)
  - Server actions → Drizzle via `@platform/db/server` (bypasses RLS)
  - Components shared, routes are thin app-specific wrappers
- Payments/points/gamification live in `apps/sevapremi/` (not shared packages yet — promote to shared only if another app needs it)

---

## Key Files Reference

| Path | Purpose |
|---|---|
| `apps/sevapremi/src/config.ts` | App identity (slug, domain, navLinks) |
| `apps/sevapremi/src/app/circles/` | Circle browse + detail + create routes |
| `apps/sevapremi/src/app/dashboard/` | My Circles, My Points, My Donations |
| `apps/sevapremi/src/app/api/circles/ai-draft/` | AI circle draft endpoint |
| `apps/sevapremi/src/app/api/payments/` | Razorpay endpoints (Phase 2A) |
| `packages/circles/src/` | @platform/circles package |
| `packages/db/src/schema.ts` | DB schema (circles, memberships, milestones, funds, donations, points) |
| `packages/db/src/seed.ts` | Seed data (sevapremi app, profile types, demo circles) |
| `packages/community/src/lib/post-types.ts` | circle_update post type config |
| `SEVAPREMI-PROGRESS.md` | Detailed checklist of completed implementation |
