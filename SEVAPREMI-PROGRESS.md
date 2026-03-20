# SevaPremi.com — Implementation Progress

## Status: Phase 1 — BUILD PASSES (sevapremi-website + 10xgrowth-website)

### Completed

#### Phase 0: App Scaffolding
- [x] Copied `apps/sasarjan/` → `apps/sevapremi/`
- [x] `package.json`: name `sevapremi-website`, port 3002, added `@platform/circles` + `@tanstack/react-query` deps
- [x] `src/config.ts`: slug `sevapremi`, domain `sevapremi.com`, navLinks (Home, Circles, Community, About)
- [x] `globals.css`: Warm orange (#E85D26) + deep teal (#0D7377) brand, light theme, Poppins heading font
- [x] `layout.tsx`: SevaPremi metadata, OG tags, Google Fonts (Poppins + Inter), no GA yet
- [x] `next.config.ts`: transpiles `@platform/circles` + all other packages
- [x] `tailwind.config.ts`: SevaPremi colors (`seva-primary`, `seva-secondary`, etc.)
- [x] `Navbar.tsx`: Light navbar with Heart icon, orange CTA button, uses `useAppConfig()`
- [x] `Footer.tsx`: Dark footer with SevaPremi links, uses `useAppConfig()`
- [x] `AppProviders.tsx`: Unchanged (from shared packages)
- [x] Removed sasarjan-specific: sections, admin, data, chat-config, auroville components, directory pages, etc.

#### Phase 1A: Circle Data Model + Schema
- [x] **New tables in `packages/db/src/schema.ts`**:
  - `circles` (id, appId, creatorId, title, description, category, status, location, state, city, targetMembers, imageUrl, metadata)
  - `circle_memberships` (circleId, userId, role: creator/admin/member)
  - `circle_milestones` (circleId, title, description, targetDate, status, sortOrder)
  - `circle_funds` (circleId, targetAmount, raisedAmount, currency, isActive)
  - `donations` (circleId, userId, amount, razorpayOrderId/PaymentId, status)
  - `user_points` (userId, appId, action, points, referenceId)
- [x] Added `circle_update` to POST_TYPES array
- [x] Added `circleUpdateMetadataSchema` (circleId, milestoneId?, updateType?)
- [x] Added Zod schemas: insertCircle, updateCircle, insertCircleMembership, insertCircleMilestone, etc.
- [x] Added enums: circleCategoryEnum, circleStatusEnum, circleMemberRoleEnum, milestoneStatusEnum
- [x] Updated `profileTypeEnum` to include volunteer, organizer, donor, ngo
- [x] All types exported (Circle, CircleMembership, CircleMilestone, etc.)

#### Phase 1A: @platform/circles Package
- [x] `packages/circles/` created with package.json, tsconfig.json
- [x] **Actions** (server actions, same pattern as `@platform/community`):
  - `circle-actions.ts`: create (auto-adds creator as member), update, delete
  - `membership-actions.ts`: join (checks existing), leave, updateRole
  - `milestone-actions.ts`: create, update, delete
- [x] **Hooks** (Supabase JS client, same pattern as usePosts):
  - `use-circles.ts`: filter by category/location/status, returns mapped circles with members/milestones/funds
  - `use-circle-detail.ts`: full detail with nested members/milestones/fund
  - `use-my-circles.ts`: user's circles with role info
- [x] **Components**:
  - `CircleCard.tsx`: Category badge, progress bars, member count, fund progress
  - `CircleFeed.tsx`: Location search, category filter pills, grid layout
  - `CircleDetail.tsx`: Header, milestones, members sidebar, fund sidebar, action bar
  - `CreateCircle.tsx`: AI draft section + full form with category picker, milestones, location
  - `MilestoneTracker.tsx`: Timeline with status icons (completed/in_progress/pending)
  - `JoinCircleButton.tsx`: Auth-aware join/already-joined states
- [x] **Lib**: `categories.ts` with 6 categories (environment, education, health, sanitation, women's empowerment, rural development)
- [x] Barrel exports: `index.ts` (client) + `server.ts` (actions)

#### Seed Data
- [x] Added `sevapremi` app to apps seed
- [x] Added 4 new profile types: volunteer, organizer, donor, ngo
- [x] Added post type permissions for new profile types
- [x] **4 demo circles** with full data:
  1. "Vegan Auroville" (Health, Priya, 3 members, 4 milestones)
  2. "100 Smoke-Free Lives" (Health, Karthik, 3 members, 4 milestones, 2 update posts)
  3. "Accident-Free Auroville" (Rural Dev, Ananya, 2 members, 4 milestones, fund ₹50K/₹12.5K)
  4. "Zero Waste Girivalam" (Environment, Meera, 4 members, 4 milestones, fund ₹1L/₹35K, 3 update posts)
- [x] 4 demo users with global_profiles, user_profiles, app_memberships

#### Phase 1A: App Routes
- [x] `/circles` — browse page with CircleFeed
- [x] `/circles/create` — create form with AI draft
- [x] `/circles/[id]` — detail page (Next.js 15 async params pattern)
- [x] `/dashboard/my-circles` — user's circles with role badges
- [x] Updated `use-dashboard-menu.ts` to include "My Circles"
- [x] Custom `DashboardContent.tsx` with circle-focused stats and quick actions

#### Phase 1B-1C: Activity Feed + AI
- [x] Added `circle_update` post type config to `@platform/community` post-types.ts (Radio icon, orange)
- [x] Exported `getProvider` from `@platform/llm/server` (was missing)
- [x] Created `/api/circles/ai-draft/route.ts` — structured LLM call that returns JSON circle draft
- [x] Updated `/api/chat/route.ts` system prompt for SevaPremi context

#### Phase 1D: Landing Page
- [x] `Hero.tsx`: Gradient background, "Action Begins in a Circle", dual CTAs
- [x] `HowItWorks.tsx`: 3-step (Describe → Form Circle → Act & Track)
- [x] `FeaturedCircles.tsx`: Shows 4 active circles from useCircles hook
- [x] `About.tsx`: Dark section explaining SevaPremi + 6 category cards
- [x] `CTA.tsx`: Orange gradient section with signup/browse CTAs
- [x] `LandingPage.tsx`: Client wrapper composing all sections

### Build Verification — DONE
- [x] `pnpm turbo run build --filter=sevapremi-website` — **PASSES** (18 routes, 50s)
- [x] `pnpm turbo run build --filter=10xgrowth-website` — **PASSES** (unchanged)
- [ ] sasarjan-website has a **pre-existing** drizzle-orm import error in admin routes (not caused by our changes)

### Not Yet Done

#### Phase 1 Remaining
- [ ] Run `pnpm db:push` to create new tables in test database
- [ ] Run `pnpm db:seed` to populate sevapremi demo data
- [ ] Manual testing: browse circles, view detail, join, create with AI
- [ ] Copy `.env.local` vars to `.env.production` for sevapremi
- [ ] Extend `usePosts` in `@platform/community` to accept optional `circleId` filter for circle activity feed

#### Phase 2 (Future)
- [ ] **Phase 2A**: Razorpay payments — create-order, verify, webhook API routes in `apps/sevapremi/src/app/api/payments/`
- [ ] **Phase 2B**: Simple points — award points on circle_created, circle_joined, update_posted, milestone_completed, donation_made
- [ ] **Phase 2C**: Location filtering — state/city dropdowns on browse page

#### Phase 3+ (After Validation)
- [ ] Translation (next-intl + LLM translate button)
- [ ] Voice input (Web Speech API → text → AI draft)
- [ ] Photo proof (Supabase storage uploads in circle updates)
- [ ] AI execution coach (cron-triggered LLM analysis)
- [ ] Advanced gamification (levels, badges, leaderboard)

### Key Files Created/Modified

| File | Action |
|---|---|
| `apps/sevapremi/` | New app (copied from sasarjan, customized) |
| `packages/circles/` | New package |
| `packages/db/src/schema.ts` | Added 6 tables + types + schemas |
| `packages/db/src/seed.ts` | Added sevapremi app, profile types, demo circles |
| `packages/community/src/lib/post-types.ts` | Added circle_update type |
| `packages/llm/src/server.ts` | Exported getProvider |

### Architecture Notes

- Circles are NOT posts — they have their own tables (membership, milestones, funds)
- Circle *activity* reuses the posts table via `circle_update` post type
- The `@platform/circles` package follows same pattern as `@platform/community`:
  - Client hooks use Supabase JS client
  - Server actions use Drizzle via `@platform/db/server`
  - Components are shared, routes are app-specific thin wrappers
- Payments/points/gamification live in `apps/sevapremi/` (not shared packages yet)
- Fund amounts stored in paise (smallest currency unit) to avoid float issues

### Vercel Deployment (When Ready)
- New Vercel project for sevapremi
- Root Directory: `apps/sevapremi`
- All other settings: defaults (same as sasarjan pattern)
