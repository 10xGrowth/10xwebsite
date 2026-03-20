# Developer Notes

**Last updated:** 2026-03-20

---

## Database Commands

```bash
# Test database (apps/10xgrowth/.env.local)
pnpm db:push           # Push schema changes to test DB
pnpm db:seed           # Seed test DB (apps, profile types, permissions)

# Production database (apps/10xgrowth/.env.production)
pnpm db:push:prod      # Push schema changes to production DB
pnpm db:seed:prod      # Seed production DB

# After ANY schema change — run BOTH:
pnpm db:push && pnpm db:push:prod
```

**When schema changes:** Always push to both DBs. If tables are new, seed both too.

---

## Pending Actions

| Action | Command | Notes |
|---|---|---|
| Apply `isAdmin` column to test DB | `pnpm db:push` | Added to `global_profiles` |
| Apply `isAdmin` column to prod DB | `pnpm db:push:prod` | Same schema change |
| Seed test DB | `pnpm db:seed` | Apps + profile types + permissions |
| Seed prod DB | `pnpm db:seed:prod` | Same data |
| Supabase storage | Manual — Supabase SQL editor | Run SQL from chat history for `community` bucket + RLS policies |
| RLS policies | Manual — Supabase SQL editor | Run SQL from chat history for all tables (both test & live) |

**Superadmin bootstrap:** `superadmin@10xgrowth.com` is auto-promoted to admin on first login to `/admin` — no manual SQL needed.

---

## Features Implemented

### Auth & Login
- Login fixed — proper error messages, `global_profiles` auto-created on login for users added directly in Supabase Auth
- Signup flow creates `global_profiles` + `user_app_memberships` + initial `user_profiles`

### Community (`/community`, `/problems`, `/solutions`, etc.)
- Full post feed with 11 post types: knowledge, story, idea, event, job, internship, fellowship, investment, solution, learning, problem
- Create posts with image upload (Supabase storage `community` bucket required)
- Like, comment, share, bookmark
- Profile-type-based permissions (entrepreneurs see different post types than students etc.)
- Directory pages: `/jobs`, `/problems`, `/solutions`, `/internships`, `/fellowships`
- Cross-app posts (`isCrossApp` flag)

### Dashboard (`/dashboard`, `/dashboard/my-posts`, `/myprofile`)
- Personalized by profile type (entrepreneur / investor / student / professional)
- Real stats: total posts, likes received, comments
- Quick actions per profile type
- Recent posts section
- **My Posts** page: view all own posts by type, delete with confirmation
- Profile management: create/edit/delete profiles per app

### Superadmin (`/admin/dashboard`, `/admin/users`)
- Access: `superadmin@10xgrowth.com` auto-promoted; other users must be manually granted via the users table
- Analytics dashboard: user growth, post growth (last 30 days line chart), posts by type, profile type distribution, members per app, recent users, recent posts
- **Dynamic**: all charts reflect live DB data — new apps / profile types / post types appear automatically
- Users table: paginated, searchable, grant/revoke admin with confirmation
- Guard: JWT verified server-side on every admin API route; non-admins redirected to `/`

---

## Architecture

### Monorepo
```
apps/
  10xgrowth/        # port 3000
  sasarjan/         # port 3001
packages/
  db/               # @platform/db — schema, Drizzle client, storage
  auth/             # @platform/auth — Supabase client, hooks, Login/Signup/Profile/Dashboard
  ui/               # @platform/ui — shadcn components, DashboardLayout, Providers
  community/        # @platform/community — PostFeed, CreatePost, actions, hooks, permissions
  llm/              # @platform/llm — ChatWidget, route handler factory
  config/           # @platform/config — AppConfig, AppConfigProvider, useAppConfig
  api-contract/     # @platform/api-contract
  tailwind-config/  # shared Tailwind preset
```

### Key Patterns
- **Server actions** (community mutations) use Drizzle via `@platform/db/server` — NOT the browser Supabase client
- **Client queries** (feeds, my posts) use Supabase JS client with React Query
- **Admin API routes** verify JWT via `supabase.auth.getUser(token)` then check `global_profiles.isAdmin` via Drizzle
- **No circular deps**: `@platform/ui` does not import from `@platform/auth`; personalization logic lives in the app layer

### Environment Files
- `.env.local` → test DB (`sasarjan-test` Supabase project)
- `.env.production` → live DB (`sasarjan-live` Supabase project)
- Both files needed in each app directory

---

## Schema — Key Tables

| Table | Purpose |
|---|---|
| `global_profiles` | One per user across all apps. Has `isAdmin` flag |
| `user_profiles` | App-scoped profile with type (entrepreneur etc.) |
| `user_app_memberships` | Which apps a user has joined |
| `apps` | Registry of all apps (seeded) |
| `profile_types` | entrepreneur, investor, student, professional (seeded) |
| `posts` | All community content — 11 post types, JSONB metadata |
| `post_type_permissions` | Which profile types can create which post types (seeded) |
| `comments`, `likes`, `shares`, `bookmarks` | Engagement tables |

### Recent Schema Changes
- `global_profiles.is_admin` (boolean, default false) — **added 2026-03-20, needs db:push**

---

## Phase History

### Phase 1 — Consistency (completed)
- `@platform/llm` — extracted ChatWidget + route handler from both apps
- Dashboard layout unified into `@platform/ui`
- Profile route normalized (`/profile` redirects to `/myprofile`)

### Phase 2 — Community CMS (completed)
- `@platform/community` package
- 11 post types with metadata schemas
- Directory pages in both apps
- Permissions seeded per profile type

### Phase 3 — Personalized Dashboard (completed)
- `useMyPosts` hook
- `useDashboardMenu` eliminates sidebar duplication
- Profile-type-aware `DashboardContent`
- My Posts page with delete
- `usePermissions` bug fixed (now reads `profile_type.slug` from joined relation)
- Post display fixed (`use-posts.ts` now maps snake_case → camelCase)

### Phase 4 — Superadmin (completed)
- `global_profiles.isAdmin` schema field
- Admin auth helper (`src/lib/admin-auth.ts`) — JWT verification + DB admin check
- API routes: `/api/admin/check`, `/api/admin/stats`, `/api/admin/users`, `/api/admin/users/[id]`
- Admin pages: `/admin/dashboard` (analytics), `/admin/users` (user management)
- Bootstrap: `superadmin@10xgrowth.com` auto-promoted on first admin access
- Self-demotion prevented server-side



Part 2 - 20th March 2026

# Sprint Plan: March 20–25, 2026

## Context

The 10xwebsite monorepo has two apps (10xGrowth, SaSarjan) sharing Supabase auth, DB, and UI packages. A third app (SevaPremi.com) is planned. The codebase has strong foundations (auth, profiles, community posts, LLM chat, dashboard layout) but significant gaps: no search, no recommendations, no wallet/payments, no settings, placeholder billing, inconsistent patterns between apps, missing security hardening (no CSRF, no rate limiting, no middleware auth guards), and the community package hasn't been wired into 10xGrowth yet. A team of 6 developers needs a structured 6-day sprint plan.

---

## Optimized Prompt (Rewritten for Token Efficiency)

> **Use this prompt in a fresh Claude Code session to execute the plan:**

```
You are planning a 6-day sprint (March 20–25) for a 6-person team on the 10xwebsite
Turborepo monorepo. Read CLAUDE.md and this plan file first.

## Team & Roles (all multi-skilled, using Claude Code + Gemini)
- **Pearl** — UX/Frontend (navigation, layouts, responsive, accessibility)
- **Sarisha** — Dashboard (dashboard pages, settings, billing UI, analytics)
- **Seanne** — LLM Chat (chat improvements, personalization, recommendations)
- **Sally** — Posts/Community (PostFeed, CreatePost, directories, search)
- **Happy** — New app SevaPremi.com (scaffold, config, brand, pages)
- **Happy-Tester** — QA/Testing (cross-app testing, security audit, E2E flows)

## Current State (verified by codebase audit)
### Implemented
- Auth: signup/login/reset with Supabase, profile types, self-healing records
- DB: 13 tables, Zod schemas, seed script (NOT YET SEEDED — run db:push + db:seed)
- Community pkg: Posts CRUD, comments, likes, shares, bookmarks, permissions RBAC
- LLM pkg: ChatWidget, 4 providers (OpenAI/Groq/OpenRouter/Gemini), prompt sanitization
- UI pkg: 60+ shadcn components, DashboardLayout/Sidebar/Header
- Config pkg: AppConfig context, useAppConfig()
- RLS: SQL file exists (supabase-rls.sql) — needs verification against current schema

### NOT Implemented
- Search (no search anywhere except admin user search)
- Recommendations engine
- Wallet/payments (billing pages are placeholders)
- Settings page (placeholder)
- CSRF protection
- Rate limiting (beyond Supabase built-in)
- Middleware auth guards (no Next.js middleware.ts)
- Email notifications (RESEND_API_KEY in turbo.json but unused)

### Consistency Gaps Between Apps
1. **Architecture**: 10xGrowth uses views/ pattern; SaSarjan uses direct components
2. **Layout**: 10xGrowth puts Nav/Footer in pages; SaSarjan puts them in root layout
3. **Dashboard**: SaSarjan has my-posts; 10xGrowth doesn't
4. **Admin**: SaSarjan has admin panel; 10xGrowth doesn't
5. **Directories**: SaSarjan has internships+fellowships; 10xGrowth only jobs/problems/solutions
6. **Community**: Not wired into 10xGrowth pages yet
7. **Navigation**: Different structures, no user menu/avatar in nav
8. **API contract**: Only newsletter+contact defined; missing all other routes

## Deliverables (in priority order)
1. **Foundation fixes**: db:push, db:seed, RLS verification, middleware auth guard
2. **Consistency**: Align both apps to same patterns (layout, nav, dashboard, directories)
3. **Community integration**: Wire PostFeed/CreatePost into both apps' community pages
4. **Dashboard completion**: Settings page, my-posts for both apps, activity feed
5. **Search**: Global search across posts, profiles, directories
6. **LLM personalization**: Context-aware chat using user profile + post history
7. **Navigation overhaul**: User avatar/menu, mobile hamburger, consistent across apps
8. **SevaPremi.com**: Scaffold new app with shared packages
9. **Security hardening**: CSRF, rate limiting, input sanitization audit, middleware
10. **Wallet/billing**: Payment integration planning (Razorpay/Stripe)

## Git Workflow
- Each dev works on personal branch: `pearl/feature-name`, `sarisha/feature-name`, etc.
- PRs target `pre-main` branch
- Happy-Tester reviews and tests on pre-main before merge to main
- Keep PRs small and focused (1 feature per PR, max ~300 lines changed)

## Output Format
For each developer, for each day, provide:
- Task name and description (1-2 sentences)
- Files to create/modify (specific paths)
- Claude Code prompt to give the developer (ready to paste)
- PR title and what to verify before merging
```

---

## Consistency Gaps & Recommended Fixes

| Gap | Current State | Recommended Fix |
|-----|--------------|-----------------|
| Views pattern | 10xGrowth: `src/views/`; SaSarjan: none | Standardize on views/ for both |
| Nav/Footer placement | 10xGrowth: per-page; SaSarjan: root layout | Move to root layout for both |
| Dashboard menu | Different between apps, hardcoded | Create shared `useDashboardMenu()` in @platform/ui |
| Admin panel | SaSarjan only | Extract to shared @platform/admin package |
| Directory pages | Different sets per app | All directory types available, filtered by app config |
| Community pages | SaSarjan wired; 10xGrowth not | Wire community package into 10xGrowth |
| User nav menu | Neither app has avatar/dropdown | Add shared UserMenu component to @platform/auth |
| Mobile nav | Inconsistent | Standardize responsive nav in @platform/ui |

## Menu Structure Recommendation

```
Navigation (all apps):
├── Home (/)
├── Community (/community)
├── Directories (dropdown)
│   ├── Jobs (/jobs)
│   ├── Internships (/internships)
│   ├── Fellowships (/fellowships)
│   ├── Problems (/problems)
│   └── Solutions (/solutions)
├── About (/about)
├── [App-specific items from config.navLinks]
└── User Menu (avatar dropdown, right-aligned)
    ├── Dashboard (/dashboard)
    ├── My Profile (/profile)
    ├── Settings (/dashboard/settings)
    └── Sign Out

Dashboard Sidebar (all apps):
├── Overview (/dashboard)
├── My Posts (/dashboard/my-posts)
├── Bookmarks (/dashboard/bookmarks)
├── Profile (/profile)
├── Settings (/dashboard/settings)
├── Billing (/dashboard/billing)
└── [Admin] (/admin) — if isAdmin
```

## Sign-up/Sign-in Process Recommendations

1. **Add social auth**: Google OAuth via Supabase (highest conversion)
2. **Onboarding flow**: After signup → guided profile completion wizard (not just dump to dashboard)
3. **Email verification**: Currently shows "check inbox" but no enforcement — add middleware guard
4. **Profile type selection**: Move from signup form to post-signup onboarding step
5. **Cross-app awareness**: Show "You're also on SaSarjan" badge if user has memberships in other apps

## Security Recommendations

1. **Add `middleware.ts`** to each app: protect `/dashboard/*`, `/profile`, `/admin/*` routes
2. **CSRF tokens**: Add via `next-csrf` or custom implementation for all POST routes
3. **Rate limiting**: Add `@upstash/ratelimit` to API routes (contact, newsletter, chat, admin)
4. **RLS audit**: Verify `supabase-rls.sql` covers posts, comments, likes, shares, bookmarks tables
5. **Admin auth**: Move `admin-auth.ts` to shared package, remove hardcoded superadmin email
6. **Input sanitization**: Extend LLM sanitization pattern to all user inputs (posts, comments, profiles)
7. **Content Security Policy**: Add CSP headers via `next.config.ts`
8. **API key handling**: LLM API keys in localStorage is insecure — move to server-side env vars or encrypted storage

---

## 6-Day Sprint Plan

### Day 1 (March 20) — Foundation & Database

#### Pearl (UX) — Navigation Consistency Audit & Shared UserMenu
**Task**: Create a shared `UserMenu` component in `@platform/auth` and audit both apps' navigation for consistency.
**Files**: `packages/auth/src/UserMenu.tsx`, `packages/auth/src/index.ts`
**PR**: `pearl/shared-user-menu`

**Claude Prompt**:
```
Read packages/auth/src/index.ts, apps/10xgrowth/src/components/Navigation.tsx,
and apps/sasarjan/src/components/Navbar.tsx.

Create a shared UserMenu component in packages/auth/src/UserMenu.tsx that:
- Shows avatar (from globalProfile.avatarUrl) or initials fallback
- Dropdown with: Dashboard, My Profile, Settings, Sign Out
- Uses useAuth() and useGlobalProfile() hooks
- Uses shadcn DropdownMenu from @platform/ui
- Export it from packages/auth/src/index.ts

Keep it simple — just the dropdown component, no nav bar changes yet.
```
**Verify**: Component renders, dropdown opens, sign-out works.

---

#### Sarisha (Dashboard) — Dashboard Menu Unification
**Task**: Create shared `useDashboardMenu` hook in `@platform/ui` and align both apps' dashboard menus.
**Files**: `packages/ui/src/hooks/use-dashboard-menu.ts`, `packages/ui/src/index.ts`
**PR**: `sarisha/dashboard-menu-hook`

**Claude Prompt**:
```
Read apps/sasarjan/src/hooks/use-dashboard-menu.ts and
apps/10xgrowth/src/app/dashboard/DashboardWrapper.tsx and
packages/ui/src/components/dashboard/Sidebar.tsx.

Create a shared useDashboardMenu() hook in packages/ui/src/hooks/use-dashboard-menu.ts that:
- Returns menu items array: Overview, My Posts, Bookmarks, Profile, Settings, Billing
- Uses useAuth() to check isAdmin and conditionally adds Admin link
- Uses useAppConfig() for app-aware URLs
- Export from packages/ui/src/index.ts
- Update both apps' DashboardWrapper to use this shared hook

Standard menu for all apps:
- Overview (/dashboard) — LayoutDashboard icon
- My Posts (/dashboard/my-posts) — FileText icon
- Bookmarks (/dashboard/bookmarks) — Bookmark icon
- Profile (/profile) — User icon
- Settings (/dashboard/settings) — Settings icon
- Billing (/dashboard/billing) — CreditCard icon
- Admin (/admin) — Shield icon (only if isAdmin)
```
**Verify**: Both apps show identical sidebar menus.

---

#### Seanne (LLM) — Chat Context Personalization
**Task**: Enhance the chat route handler to include user profile context in system prompts.
**Files**: `packages/llm/src/route-handler.ts`, `packages/llm/src/types.ts`
**PR**: `seanne/chat-personalization`

**Claude Prompt**:
```
Read packages/llm/src/route-handler.ts, packages/llm/src/types.ts,
and packages/llm/src/client.ts.

Enhance createChatRouteHandler to accept an optional profileContext parameter.
When the client sends a chat request, include the user's profile type and name
in the system prompt so the AI can personalize responses.

Changes:
1. In types.ts, add to ChatRouteConfig: profileContextEnabled?: boolean
2. In route-handler.ts, if profileContextEnabled, read userName and profileType
   from the request body and append to system prompt:
   "You are talking to {userName}, who is a {profileType} on {appName}."
3. In client.ts callLLM(), pass userName and profileType from useAuth/useUserProfiles
   data in the request body

Keep backward compatible — if profileContextEnabled is not set, behavior unchanged.
```
**Verify**: Chat responses reference user's name and role.

---

#### Sally (Posts) — Wire Community into 10xGrowth
**Task**: Add community page functionality to 10xGrowth using the existing `@platform/community` package.
**Files**: `apps/10xgrowth/src/app/community/page.tsx`, `apps/10xgrowth/src/views/CommunityPage.tsx`
**PR**: `sally/10xgrowth-community`

**Claude Prompt**:
```
Read apps/sasarjan/src/app/community/page.tsx and
packages/community/src/index.ts and
packages/community/src/components/PostFeed.tsx and
packages/community/src/components/CreatePost.tsx.

Wire the community package into 10xGrowth:
1. Update apps/10xgrowth/src/app/community/page.tsx to render a CommunityPage view
2. Create apps/10xgrowth/src/views/CommunityPage.tsx that:
   - Imports PostFeed, CreatePost, PostTypeFilter from @platform/community
   - Shows CreatePost for authenticated users (use useAuth)
   - Shows PostTypeFilter + PostFeed below
   - Follows the same pattern as SaSarjan's community page
3. Follow the views/ pattern used in 10xGrowth (thin page wrapper → view component)
```
**Verify**: `/community` on 10xGrowth shows post feed and create form.

---

#### Happy (SevaPremi) — Scaffold New App
**Task**: Create the SevaPremi.com app by copying SaSarjan as template.
**Files**: `apps/sevapremi/` (new directory)
**PR**: `happy/scaffold-sevapremi`

**Claude Prompt**:
```
Read apps/sasarjan/src/config.ts, apps/sasarjan/src/app/layout.tsx,
apps/sasarjan/src/components/AppProviders.tsx, and apps/sasarjan/package.json.

Scaffold a new app at apps/sevapremi/ for SevaPremi.com:
1. Copy apps/sasarjan/ as template to apps/sevapremi/
2. Update package.json: name to "sevapremi-website", port to 3002
3. Create src/config.ts with:
   - slug: "sevapremi", name: "SevaPremi", domain: "sevapremi.com"
   - email: "info@sevapremi.com"
   - navLinks: Home, Community, About, Directories (jobs, problems, solutions)
4. Update src/app/layout.tsx: change metadata title/description, font choices
5. Create src/app/globals.css with distinct brand colors (warm orange/amber theme)
6. Update next.config.ts: same transpilePackages as sasarjan
7. Add to pnpm-workspace.yaml if needed
8. Remove sasarjan-specific content (auroville, initiatives, ecosystem data)
9. Keep: auth pages, dashboard, community, chat — all from shared packages

Do NOT add to seed.ts yet (separate PR). Just get the app shell compiling.
```
**Verify**: `pnpm turbo run dev --filter=sevapremi-website` starts on port 3002.

---

#### Happy-Tester (QA) — Database Setup & RLS Audit
**Task**: Run db:push/db:seed and audit RLS policies against current schema.
**Files**: `supabase-rls.sql`, document findings
**PR**: `happy-tester/rls-audit`

**Claude Prompt**:
```
Read supabase-rls.sql and packages/db/src/schema.ts.

1. Compare the RLS policies in supabase-rls.sql against the current schema tables.
   Identify any tables that LACK RLS policies. Expected missing:
   - posts, comments, likes, shares, bookmarks, post_type_permissions

2. Write updated RLS SQL for the missing tables:
   - posts: SELECT public visible; INSERT/UPDATE/DELETE own only (user_id = auth.uid())
   - comments: SELECT where post is visible; INSERT own; DELETE own
   - likes: SELECT all; INSERT own; DELETE own (toggle)
   - shares: SELECT all; INSERT own
   - bookmarks: SELECT own only; INSERT own; DELETE own
   - post_type_permissions: SELECT public (lookup table)

3. Update supabase-rls.sql with the complete policy set.

Also document: which policies need to be applied manually in Supabase SQL editor
for both test and production databases.
```
**Verify**: Updated SQL file covers all 13 tables.

---

### Day 2 (March 21) — Auth Hardening & Layout Consistency

#### Pearl (UX) — Unify Navigation Layout Pattern
**Task**: Move Nav/Footer to root layout in 10xGrowth (matching SaSarjan pattern) and integrate UserMenu.
**Files**: `apps/10xgrowth/src/app/layout.tsx`, `apps/10xgrowth/src/components/Navigation.tsx`
**PR**: `pearl/10xgrowth-layout-unify`

**Claude Prompt**:
```
Read apps/10xgrowth/src/app/layout.tsx, apps/10xgrowth/src/components/Navigation.tsx,
apps/10xgrowth/src/components/Footer.tsx, and apps/sasarjan/src/app/layout.tsx.

Unify 10xGrowth to use the same layout pattern as SaSarjan:
1. Move <Navigation /> and <Footer /> into 10xGrowth's root layout.tsx
   (currently they're imported per-page)
2. Remove Navigation/Footer imports from individual page files/views
3. Add the shared UserMenu component (from @platform/auth) to Navigation.tsx
   - Show Login/Sign Up buttons when not authenticated
   - Show UserMenu dropdown when authenticated
4. Ensure dashboard pages suppress the main nav (use a route group or conditional)

Test: all pages still render correctly with nav at top and footer at bottom.
```
**Verify**: Nav/Footer appear on all pages, UserMenu shows for logged-in users.

---

#### Sarisha (Dashboard) — Settings Page Implementation
**Task**: Build a real Settings page replacing the placeholder.
**Files**: `packages/ui/src/components/dashboard/SettingsContent.tsx`, app dashboard pages
**PR**: `sarisha/settings-page`

**Claude Prompt**:
```
Read apps/10xgrowth/src/app/dashboard/settings/page.tsx,
apps/sasarjan/src/app/dashboard/settings/page.tsx,
packages/auth/src/use-profile.ts, and packages/auth/src/Profile.tsx.

Build a shared SettingsContent component in packages/ui/src/components/dashboard/SettingsContent.tsx:
1. Sections:
   - Account: email (read-only), change password button
   - Notifications: toggle switches (email notifications, post updates, newsletter)
   - Privacy: profile visibility (public/private), show email toggle
   - Danger Zone: delete account button (with confirmation dialog)
2. Use shadcn components: Card, Switch, Button, AlertDialog
3. For now, store notification/privacy prefs in userProfiles.metadata JSONB
4. Update both apps' settings/page.tsx to use this shared component
5. Wire change password to Supabase auth.updateUser({password})

Keep it functional but simple — no backend for notifications yet, just save prefs.
```
**Verify**: Settings page loads, toggles save to profile metadata, password change works.

---

#### Seanne (LLM) — Chat History & Suggested Questions
**Task**: Add chat history persistence and app-specific suggested questions.
**Files**: `packages/llm/src/ChatWidget.tsx`, `apps/*/src/chat-config.ts`
**PR**: `seanne/chat-history`

**Claude Prompt**:
```
Read packages/llm/src/ChatWidget.tsx, apps/10xgrowth/src/chat-config.ts,
and apps/sasarjan/src/chat-config.ts.

Enhance the ChatWidget:
1. Persist chat history to localStorage (key: `chat-history-{appSlug}`)
   - Save last 50 messages
   - Load on mount, clear button to reset
2. Show suggested questions as clickable chips when chat is empty
   - Read from chat-config.ts suggestedQuestions array
3. Add a "New Chat" button that clears history and shows suggestions again
4. Add typing indicator (3 dots animation) while waiting for response

Keep the floating widget UX — don't change the toggle/position behavior.
```
**Verify**: Chat persists across page refreshes, suggested questions work.

---

#### Sally (Posts) — Directory Pages with PostFeed
**Task**: Wire directory pages (jobs, problems, solutions) to use PostFeed filtered by type.
**Files**: `apps/10xgrowth/src/app/jobs/page.tsx`, `problems/page.tsx`, `solutions/page.tsx`
**PR**: `sally/directory-pages`

**Claude Prompt**:
```
Read apps/sasarjan/src/app/jobs/page.tsx, apps/10xgrowth/src/app/jobs/page.tsx,
packages/community/src/components/PostFeed.tsx, and
packages/community/src/components/DirectoryListing.tsx.

Update all directory pages in BOTH apps to use the community package:
1. Each directory page should render PostFeed with postType filter:
   - /jobs → postType="job"
   - /problems → postType="problem"
   - /solutions → postType="solution"
   - /internships → postType="internship" (SaSarjan only)
   - /fellowships → postType="fellowship" (SaSarjan only)
2. Add CreatePost button (filtered to that type) for authenticated users
3. Add to 10xGrowth config.ts navLinks: internships and fellowships directories
4. Each page should have proper metadata (title, description)
5. Use the views/ pattern for 10xGrowth, component pattern for SaSarjan (keep existing conventions for now)
```
**Verify**: Each directory page shows filtered posts and allows creation.

---

#### Happy (SevaPremi) — Brand Identity & Home Page
**Task**: Design SevaPremi's home page sections and brand styling.
**Files**: `apps/sevapremi/src/components/sections/*`, `apps/sevapremi/src/app/globals.css`
**PR**: `happy/sevapremi-homepage`

**Claude Prompt**:
```
Read apps/sevapremi/src/app/globals.css and apps/sasarjan/src/components/sections/Hero.tsx
as reference.

SevaPremi.com is a community service platform ("Seva" = service, "Premi" = lover).
Theme: warm, compassionate, community-focused.

1. Update globals.css with brand colors:
   - Primary: warm amber (#F59E0B)
   - Secondary: deep orange (#EA580C)
   - Accent: soft cream (#FEF3C7)
   - Background: warm white, dark mode support

2. Create home page sections in apps/sevapremi/src/components/sections/:
   - Hero.tsx: "Connect. Serve. Transform." tagline, CTA to sign up
   - MissionSection.tsx: Platform mission and values
   - HowItWorks.tsx: 3-step process (Join → Find → Serve)
   - AreasOfService.tsx: Card grid of service areas
   - JoinSection.tsx: CTA with sign-up button

3. Compose sections in the home page (src/app/page.tsx)

Use shadcn components and Tailwind. Make it responsive and accessible.
```
**Verify**: Home page renders with brand styling, responsive on mobile.

---

#### Happy-Tester (QA) — Auth Flow E2E Testing
**Task**: Manually test all auth flows on both apps and document issues.
**Files**: Create `docs/qa/auth-test-results.md`
**PR**: `happy-tester/auth-testing-d2`

**Claude Prompt**:
```
Read packages/auth/src/Login.tsx, packages/auth/src/Signup.tsx,
packages/auth/src/ForgotPassword.tsx, packages/auth/src/ResetPassword.tsx,
and packages/auth/src/Profile.tsx.

Create a test checklist document at docs/qa/auth-test-results.md covering:

## Test Cases
For EACH app (10xGrowth, SaSarjan):
1. Signup: new user, each profile type, validation errors, duplicate email
2. Login: valid creds, wrong password, unconfirmed email, rate limiting
3. Forgot password: valid email, non-existent email
4. Reset password: matching passwords, mismatch, weak password
5. Profile: view, edit name/phone/location, add second profile type, delete profile
6. Dashboard: loads after login, sidebar links work, data displays
7. Auth guard: accessing /dashboard without login (should redirect)
8. Cross-app: login on 10xGrowth, check if session works on SaSarjan

Format each as: Test | Steps | Expected | Actual | Status (Pass/Fail/Blocked)
Leave Actual and Status blank for the tester to fill in manually.
```
**Verify**: Document is comprehensive and covers edge cases.

---

### Day 3 (March 22) — Search, Middleware & My Posts

#### Pearl (UX) — Global Search Component
**Task**: Create a shared search component with command palette (Cmd+K).
**Files**: `packages/ui/src/components/SearchDialog.tsx`
**PR**: `pearl/search-component`

**Claude Prompt**:
```
Read packages/ui/src/components/dialog.tsx and packages/ui/src/components/input.tsx.

Create a global search dialog at packages/ui/src/components/SearchDialog.tsx:
1. Command palette style (Cmd+K / Ctrl+K to open)
2. Uses shadcn Dialog + Input
3. Search categories: Posts, People, Jobs (tabs or grouped results)
4. Debounced input (300ms)
5. Props: onSearch(query, category) callback, results array, isLoading
6. Result items show: icon, title, subtitle, link
7. Keyboard navigation (arrow keys, Enter to select)
8. Export from packages/ui/src/index.ts

This is the UI component only — the search API will be built separately.
Keep it generic so any app can use it with their own search backend.
```
**Verify**: Dialog opens on Cmd+K, renders results, keyboard nav works.

---

#### Sarisha (Dashboard) — My Posts & Bookmarks Pages
**Task**: Add My Posts and Bookmarks dashboard pages to both apps.
**Files**: `apps/10xgrowth/src/app/dashboard/my-posts/page.tsx`, `apps/10xgrowth/src/app/dashboard/bookmarks/page.tsx`, same for sasarjan
**PR**: `sarisha/dashboard-my-posts-bookmarks`

**Claude Prompt**:
```
Read apps/sasarjan/src/app/dashboard/my-posts/page.tsx,
apps/sasarjan/src/app/dashboard/my-posts/MyPostsWrapper.tsx,
packages/community/src/hooks/use-my-posts.ts, and
packages/community/src/components/PostFeed.tsx.

1. Add my-posts page to 10xGrowth (matching SaSarjan's pattern):
   - apps/10xgrowth/src/app/dashboard/my-posts/page.tsx
   - Use DashboardLayout + PostFeed with useMyPosts hook

2. Create bookmarks page for BOTH apps:
   - apps/10xgrowth/src/app/dashboard/bookmarks/page.tsx
   - apps/sasarjan/src/app/dashboard/bookmarks/page.tsx
   - Create packages/community/src/hooks/use-bookmarks.ts
     (fetch posts where user has a bookmark entry)
   - Display bookmarked posts using PostCard component

3. Each page should use the shared DashboardLayout with proper menu highlighting
```
**Verify**: My Posts shows user's posts, Bookmarks shows saved posts.

---

#### Seanne (LLM) — Search API for Posts & Profiles
**Task**: Create search API route that queries posts and profiles.
**Files**: `packages/community/src/actions/search-actions.ts`, app API routes
**PR**: `seanne/search-api`

**Claude Prompt**:
```
Read packages/db/src/schema.ts, packages/community/src/hooks/use-posts.ts,
and packages/auth/src/use-profile.ts.

Create a search system:
1. Create packages/community/src/actions/search-actions.ts:
   - searchPosts(query, filters): full-text search on posts.title + posts.description
     using Drizzle ilike or PostgreSQL ts_vector if available
   - searchProfiles(query): search global_profiles.full_name + user_profiles.title/bio
   - Both return typed results with pagination (limit, offset)

2. Create a search API route in each app at src/app/api/search/route.ts:
   - GET /api/search?q=term&type=posts|profiles|all&page=1
   - Uses the search actions from community package
   - Returns JSON: { posts: [], profiles: [], total: number }

3. Create packages/community/src/hooks/use-search.ts:
   - useSearch(query, type) hook using TanStack React Query
   - Debounced, cached results
   - Export from packages/community/src/index.ts
```
**Verify**: `/api/search?q=test` returns matching posts and profiles.

---

#### Sally (Posts) — Post Detail Page & Comments
**Task**: Create individual post detail pages with full comment threads.
**Files**: `apps/*/src/app/community/[slug]/page.tsx`
**PR**: `sally/post-detail-page`

**Claude Prompt**:
```
Read packages/community/src/components/PostCard.tsx,
packages/community/src/components/CommentSection.tsx,
packages/community/src/actions/post-actions.ts, and
packages/db/src/schema.ts (posts table has slug column).

Create post detail pages:
1. apps/sasarjan/src/app/community/[slug]/page.tsx
2. apps/10xgrowth/src/app/community/[slug]/page.tsx (use views/ pattern)

Each page should:
- Fetch post by slug using a new getPostBySlug server action
- Display full post content (title, description, metadata, image, author info)
- Show CommentSection with all comments
- Show like/bookmark/share buttons
- Add meta tags for SEO (generateMetadata)
- Handle 404 if post not found
- Add "Back to Community" link

Create the getPostBySlug action in packages/community/src/actions/post-actions.ts.
```
**Verify**: Clicking a post title navigates to detail page with comments.

---

#### Happy (SevaPremi) — Auth Pages & Dashboard
**Task**: Set up auth pages and dashboard for SevaPremi using shared packages.
**Files**: `apps/sevapremi/src/app/login/page.tsx`, etc.
**PR**: `happy/sevapremi-auth-dashboard`

**Claude Prompt**:
```
Read apps/sasarjan/src/app/login/page.tsx, apps/sasarjan/src/app/signup/page.tsx,
apps/sasarjan/src/app/dashboard/page.tsx, and apps/sasarjan/src/app/dashboard/DashboardWrapper.tsx.

Set up all auth and dashboard pages for SevaPremi:
1. Auth pages (copy pattern from sasarjan, using @platform/auth components):
   - /login, /signup, /forgot-password, /reset-password, /profile, /myprofile
2. Dashboard pages:
   - /dashboard (with DashboardWrapper using shared useDashboardMenu)
   - /dashboard/billing, /dashboard/settings (can be placeholder for now)
   - /dashboard/my-posts
3. Community page: /community (using @platform/community PostFeed + CreatePost)
4. Chat API route: /api/chat (using createChatRouteHandler from @platform/llm)
5. Add sevapremi to packages/db/src/seed.ts apps array

All pages use shared packages — minimal custom code.
```
**Verify**: Login, signup, dashboard, community all functional on SevaPremi.

---

#### Happy-Tester (QA) — Middleware Auth Guard
**Task**: Create Next.js middleware for auth-protected routes in all apps.
**Files**: `apps/10xgrowth/src/middleware.ts`, `apps/sasarjan/src/middleware.ts`, `apps/sevapremi/src/middleware.ts`
**PR**: `happy-tester/auth-middleware`

**Claude Prompt**:
```
Read packages/auth/src/supabase.ts and any existing middleware files.

Create Next.js middleware for each app that:
1. Protected routes: /dashboard/*, /profile, /myprofile, /admin/*
2. Public routes: /, /login, /signup, /forgot-password, /reset-password, /community, /api/*
3. Check for Supabase session using the request cookies
4. If no session on protected route → redirect to /login?redirect={originalPath}
5. After login, redirect back to the original path
6. For /admin/* routes, verify isAdmin flag (check global_profiles)

Use @supabase/ssr for server-side session checking in middleware.
Create the middleware.ts in each app's src/ directory.
Add matcher config to only run on relevant paths.

Important: middleware runs on Edge — use only Edge-compatible APIs.
```
**Verify**: Unauthenticated users get redirected from /dashboard to /login.

---

### Day 4 (March 23) — Recommendations, Wallet Planning & Polish

#### Pearl (UX) — Responsive Navigation Overhaul
**Task**: Rebuild navigation to be consistent, responsive, and accessible across all apps.
**Files**: `packages/ui/src/components/Navigation.tsx` (new shared component)
**PR**: `pearl/shared-navigation`

**Claude Prompt**:
```
Read apps/10xgrowth/src/components/Navigation.tsx,
apps/sasarjan/src/components/Navbar.tsx, and
packages/config/src/types.ts (NavLink interface).

Create a shared Navigation component at packages/ui/src/components/Navigation.tsx:
1. Desktop: horizontal nav with dropdowns, logo left, UserMenu right
2. Mobile: hamburger → slide-out drawer with all links
3. Reads navLinks from useAppConfig()
4. Supports nested NavLink.children as dropdown menus
5. Active link highlighting based on current path
6. Integrates UserMenu from @platform/auth (login/signup buttons or avatar dropdown)
7. Uses shadcn Sheet for mobile drawer
8. Accessible: proper aria labels, keyboard navigation, focus management
9. Sticky header with backdrop blur on scroll

Export from @platform/ui. Update both apps to use this shared component
instead of their custom Navigation/Navbar.
```
**Verify**: Navigation works on desktop and mobile, all links correct per app config.

---

#### Sarisha (Dashboard) — Activity Feed & Dashboard Stats
**Task**: Build a real dashboard overview with activity feed and stats.
**Files**: `packages/ui/src/components/dashboard/ActivityFeed.tsx`, `packages/ui/src/components/dashboard/StatsCards.tsx`
**PR**: `sarisha/dashboard-overview`

**Claude Prompt**:
```
Read packages/auth/src/Dashboard.tsx and
packages/community/src/hooks/use-posts.ts and
packages/community/src/hooks/use-my-posts.ts.

Replace the current static Dashboard with dynamic content:

1. Create packages/ui/src/components/dashboard/StatsCards.tsx:
   - Total Posts (count from useMyPosts)
   - Total Likes received
   - Profile completion % (check which fields are filled)
   - Member since date

2. Create packages/ui/src/components/dashboard/ActivityFeed.tsx:
   - Recent activity: "You posted X", "Y liked your post", "Z commented on your post"
   - For now, derive from posts/likes/comments data (no real-time yet)
   - Chronological, last 20 items
   - Each item: icon, description, timestamp, link to post

3. Update packages/auth/src/Dashboard.tsx to compose these components
   instead of the current hardcoded stats
```
**Verify**: Dashboard shows real data from user's posts and engagement.

---

#### Seanne (LLM) — Recommendation Engine (Content-Based)
**Task**: Build a simple recommendation system based on user's profile type and post interactions.
**Files**: `packages/community/src/hooks/use-recommendations.ts`, `packages/community/src/actions/recommendation-actions.ts`
**PR**: `seanne/recommendations`

**Claude Prompt**:
```
Read packages/db/src/schema.ts (posts, likes, bookmarks tables),
packages/community/src/hooks/use-posts.ts, and
packages/community/src/lib/permissions.ts.

Build a content-based recommendation system:

1. Create packages/community/src/actions/recommendation-actions.ts:
   - getRecommendedPosts(userId, appId, limit=10):
     a. Get user's profile type → determine relevant post types
     b. Get user's liked/bookmarked post types → weight those higher
     c. Exclude user's own posts and already-seen posts
     d. Sort by: matching post type (weight 3) + recency (weight 2) + popularity/likes (weight 1)
     e. Return scored, sorted posts

2. Create packages/community/src/hooks/use-recommendations.ts:
   - useRecommendations() hook using TanStack Query
   - Returns recommended posts array

3. Export both from packages/community/src/index.ts

Keep it simple — no ML, just weighted scoring based on profile affinity and engagement.
```
**Verify**: Recommendations return relevant posts based on user's profile type.

---

#### Sally (Posts) — Post Editing & Deletion UI
**Task**: Add edit and delete functionality to PostCard for post owners.
**Files**: `packages/community/src/components/PostCard.tsx`, `packages/community/src/components/EditPostDialog.tsx`
**PR**: `sally/post-edit-delete`

**Claude Prompt**:
```
Read packages/community/src/components/PostCard.tsx,
packages/community/src/components/CreatePost.tsx, and
packages/community/src/actions/post-actions.ts.

Add edit/delete capabilities:
1. In PostCard.tsx, show a "..." menu (DropdownMenu) for post owner:
   - Edit → opens EditPostDialog
   - Delete → confirmation AlertDialog → calls deletePostAction

2. Create packages/community/src/components/EditPostDialog.tsx:
   - Pre-filled form with current post data (reuse CreatePost form fields)
   - Calls updatePostAction on submit
   - Dialog/Sheet from shadcn

3. Use useAuth() to check if current user is the post owner
4. Show the menu only for the post owner (userId matches)
5. After edit/delete, invalidate the posts query cache

Export EditPostDialog from packages/community/src/index.ts.
```
**Verify**: Post owners can edit and delete their posts from the feed.

---

#### Happy (SevaPremi) — Directory Pages & Seed Data
**Task**: Add directory pages and update seed data for SevaPremi.
**Files**: `apps/sevapremi/src/app/jobs/page.tsx`, `packages/db/src/seed.ts`
**PR**: `happy/sevapremi-directories`

**Claude Prompt**:
```
Read apps/sasarjan/src/app/jobs/page.tsx and packages/db/src/seed.ts.

1. Create directory pages for SevaPremi (follow Sally's pattern from Day 2):
   - /jobs, /problems, /solutions
   - Each uses PostFeed with postType filter from @platform/community

2. Update packages/db/src/seed.ts:
   - Add sevapremi app: { slug: 'sevapremi', name: 'SevaPremi', domain: 'sevapremi.com' }
   - Keep existing apps (10xgrowth, sasarjan, talentexcel)

3. Run pnpm db:push && pnpm db:seed to verify seed works
   (Note: only do this on test database, not production)
```
**Verify**: Directory pages render, seed includes sevapremi app.

---

#### Happy-Tester (QA) — Cross-App Integration Testing
**Task**: Test all features across both apps, document bugs.
**Files**: `docs/qa/integration-test-d4.md`
**PR**: `happy-tester/integration-tests-d4`

**Claude Prompt**:
```
Create a comprehensive integration test document at docs/qa/integration-test-d4.md.

Test matrix (for 10xGrowth AND SaSarjan):
1. Community: create post, view feed, filter by type, like, comment, bookmark, share
2. Directories: each type shows filtered posts, create from directory page
3. Dashboard: overview loads, my-posts shows user's posts, bookmarks page works
4. Settings: all toggles save, password change works
5. Search: Cmd+K opens, results display, navigation works
6. Chat: send message, get response, history persists, suggestions show
7. Navigation: all links work, mobile menu, UserMenu dropdown
8. Auth middleware: protected routes redirect, login redirect-back works
9. Cross-app: same user, different profile types per app
10. Responsive: test all above on mobile viewport (375px)

Format: Test | App | Steps | Expected | Actual | Status | Bug ID
```
**Verify**: Document covers all features, ready for manual testing.

---

### Day 5 (March 24) — Security, Wallet UI & Recommendations UI

#### Pearl (UX) — Onboarding Flow After Signup
**Task**: Build a post-signup onboarding wizard for profile completion.
**Files**: `packages/auth/src/OnboardingWizard.tsx`, app onboarding pages
**PR**: `pearl/onboarding-wizard`

**Claude Prompt**:
```
Read packages/auth/src/Signup.tsx, packages/auth/src/Profile.tsx,
and packages/auth/src/use-profile.ts.

Create a post-signup onboarding wizard:
1. packages/auth/src/OnboardingWizard.tsx:
   - Step 1: Welcome + avatar upload (Supabase storage)
   - Step 2: Complete profile (phone, location, bio, organization)
   - Step 3: Choose interests/areas (tags stored in userProfiles.metadata)
   - Step 4: "You're all set!" with CTA to dashboard or community
   - Progress bar at top, skip button, back/next navigation
   - Uses useGlobalProfile() and useUserProfiles() to save data

2. Create /onboarding route in each app
3. After signup, redirect to /onboarding instead of /dashboard
4. On /dashboard, check if profile is incomplete → show banner linking to /onboarding

Export OnboardingWizard from @platform/auth.
```
**Verify**: New signup flows through wizard, data saves correctly.

---

#### Sarisha (Dashboard) — Wallet/Billing UI (Phase 1)
**Task**: Design the wallet/billing page UI with payment method management.
**Files**: `packages/ui/src/components/dashboard/BillingContent.tsx`
**PR**: `sarisha/billing-ui`

**Claude Prompt**:
```
Read apps/10xgrowth/src/app/dashboard/billing/page.tsx and
packages/db/src/schema.ts.

Build the billing page UI (no payment integration yet — UI only):

1. Create packages/ui/src/components/dashboard/BillingContent.tsx:
   - Current Plan card: Free tier display, upgrade CTA
   - Payment Methods section: "Add payment method" button, empty state
   - Transaction History: empty state with "No transactions yet"
   - Wallet Balance: display area (shows ₹0.00)
   - Credits/tokens section for LLM usage tracking

2. Use shadcn Card, Table, Badge, Button components
3. All data is static/mock for now — prepare interfaces for real data:
   - interface PaymentMethod { id, type, last4, expiry, isDefault }
   - interface Transaction { id, date, description, amount, status }
   - interface WalletBalance { amount, currency, credits }

4. Update both apps' billing/page.tsx to use BillingContent
5. Add a note: "Payment integration coming soon" where appropriate

This is the UI shell — Razorpay/Stripe integration will be a future sprint.
```
**Verify**: Billing page renders with all sections, looks professional.

---

#### Seanne (LLM) — Recommendations UI & Feed Integration
**Task**: Create a "Recommended for You" section and integrate into community feed.
**Files**: `packages/community/src/components/RecommendedPosts.tsx`
**PR**: `seanne/recommendations-ui`

**Claude Prompt**:
```
Read packages/community/src/hooks/use-recommendations.ts (from Day 4),
packages/community/src/components/PostFeed.tsx, and
packages/community/src/components/PostCard.tsx.

1. Create packages/community/src/components/RecommendedPosts.tsx:
   - "Recommended for You" section with horizontal scroll cards
   - Uses useRecommendations() hook
   - Shows 5-8 post cards in a carousel/scroll container
   - Each card: title, post type badge, likes count, author
   - Clicking navigates to post detail page
   - Show only for authenticated users
   - Skeleton loading state

2. Integrate into community pages:
   - Show RecommendedPosts above the main PostFeed
   - Only show if user has activity (liked/bookmarked something)

3. Add to dashboard overview as well (below stats, above activity feed)

Export from packages/community/src/index.ts.
```
**Verify**: Recommended posts show relevant content, carousel scrolls.

---

#### Sally (Posts) — Cross-App Posts & Visibility Controls
**Task**: Implement cross-app post sharing and visibility settings.
**Files**: `packages/community/src/components/CreatePost.tsx`, `packages/community/src/hooks/use-posts.ts`
**PR**: `sally/cross-app-visibility`

**Claude Prompt**:
```
Read packages/community/src/components/CreatePost.tsx,
packages/community/src/hooks/use-posts.ts, and
packages/db/src/schema.ts (posts table: isCrossApp, visibility columns).

Enhance post creation and display with visibility controls:
1. In CreatePost.tsx:
   - Add visibility dropdown: Public, Private, Draft, Unlisted
   - Add "Share across all apps" toggle (sets isCrossApp=true)
   - Show tooltip explaining cross-app: "This post will appear on all platform apps"

2. In use-posts.ts:
   - When fetching posts, respect visibility:
     - Public: everyone sees
     - Private: only author sees
     - Draft: only author sees, with "Draft" badge
     - Unlisted: accessible by direct link only
   - Include cross-app posts (isCrossApp=true from other apps) in feed

3. In PostCard.tsx:
   - Show visibility badge (Private/Draft/Unlisted) for post owner
   - Show app origin badge for cross-app posts ("From SaSarjan")

Test: create a post on SaSarjan with isCrossApp=true, verify it appears on 10xGrowth.
```
**Verify**: Visibility options work, cross-app posts appear in other app feeds.

---

#### Happy (SevaPremi) — About Page & Contact
**Task**: Build SevaPremi's about and contact pages.
**Files**: `apps/sevapremi/src/app/about/page.tsx`, `apps/sevapremi/src/app/contact/page.tsx`
**PR**: `happy/sevapremi-about-contact`

**Claude Prompt**:
```
Read apps/sasarjan/src/app/contact/page.tsx and
apps/10xgrowth/src/views/About.tsx as references.

Create about and contact pages for SevaPremi:

1. apps/sevapremi/src/app/about/page.tsx:
   - Mission statement: community service and social impact
   - Team section (placeholder with role cards)
   - Values: Service, Community, Sustainability, Inclusivity
   - Timeline/journey section

2. apps/sevapremi/src/app/contact/page.tsx:
   - Contact form (name, email, message) — POST to /api/contact
   - Create /api/contact/route.ts using @platform/db/server
   - Social links section
   - Map placeholder or location info

3. Update sevapremi config.ts navLinks to include About and Contact

Use shadcn components, keep responsive and accessible.
```
**Verify**: About and contact pages render, contact form submits.

---

#### Happy-Tester (QA) — Security Audit
**Task**: Audit all API routes for security vulnerabilities.
**Files**: `docs/qa/security-audit.md`
**PR**: `happy-tester/security-audit`

**Claude Prompt**:
```
Read all API route files:
- apps/10xgrowth/src/app/api/*/route.ts
- apps/sasarjan/src/app/api/*/route.ts
- packages/community/src/actions/*.ts
- packages/llm/src/route-handler.ts
- apps/sasarjan/src/lib/admin-auth.ts

Create docs/qa/security-audit.md documenting:

1. Input validation: Does every endpoint validate input? List any missing validation.
2. Authentication: Which endpoints require auth? Which don't but should?
3. Authorization: Are there proper ownership checks (user can only edit own posts)?
4. Rate limiting: Which endpoints are vulnerable to abuse?
5. SQL injection: Are all queries parameterized (Drizzle should handle this)?
6. XSS: Is user content sanitized before display?
7. CSRF: Which POST endpoints lack CSRF protection?
8. Admin routes: Is admin auth properly enforced?
9. File upload: Is image upload validated for type/size?
10. API key exposure: Any secrets in client-side code?

For each finding: Severity (Critical/High/Medium/Low), Description, Recommendation.
```
**Verify**: Audit document is thorough with actionable recommendations.

---

### Day 6 (March 25) — Integration, Testing & Deploy Prep

#### Pearl (UX) — Footer Consistency & Accessibility Audit
**Task**: Create shared Footer component and run accessibility checks.
**Files**: `packages/ui/src/components/Footer.tsx`
**PR**: `pearl/shared-footer-a11y`

**Claude Prompt**:
```
Read apps/10xgrowth/src/components/Footer.tsx and
apps/sasarjan/src/components/Footer.tsx.

1. Create shared Footer at packages/ui/src/components/Footer.tsx:
   - Reads app name, email, domain from useAppConfig()
   - Sections: About (brief), Quick Links, Legal (Privacy, Terms), Social, Copyright
   - Responsive: 4-column desktop, stacked mobile
   - Dark mode support

2. Update both apps to use the shared Footer

3. Run a quick accessibility audit on both apps:
   - Check all images have alt text
   - Check form labels are associated
   - Check color contrast meets WCAG AA
   - Check keyboard navigation works
   - Document any issues found

Export Footer from @platform/ui.
```
**Verify**: Footer renders correctly on both apps, accessibility issues documented.

---

#### Sarisha (Dashboard) — Admin Dashboard (Shared)
**Task**: Extract admin dashboard to shared package and add to both apps.
**Files**: `packages/ui/src/components/admin/AdminDashboard.tsx`
**PR**: `sarisha/shared-admin`

**Claude Prompt**:
```
Read apps/sasarjan/src/components/admin/AdminShell.tsx,
apps/sasarjan/src/components/admin/AdminAnalytics.tsx,
apps/sasarjan/src/components/admin/AdminUsersTable.tsx, and
apps/sasarjan/src/app/api/admin/*/route.ts.

Extract admin components to shared package:
1. Move admin components to packages/ui/src/components/admin/:
   - AdminShell.tsx, AdminAnalytics.tsx, AdminUsersTable.tsx
2. Move admin-auth.ts to packages/auth/src/admin-auth.ts
3. Create admin API routes in 10xGrowth (copy from SaSarjan):
   - /api/admin/check, /api/admin/stats, /api/admin/users, /api/admin/users/[id]
4. Add /admin and /admin/dashboard pages to 10xGrowth
5. Remove hardcoded superadmin email — use global_profiles.isAdmin flag only

Export admin components from @platform/ui and admin-auth from @platform/auth.
```
**Verify**: Admin panel works on both apps for admin users.

---

#### Seanne (LLM) — LLM-Powered Search Enhancement
**Task**: Add AI-powered search summaries using the LLM package.
**Files**: `packages/community/src/actions/search-actions.ts`
**PR**: `seanne/ai-search`

**Claude Prompt**:
```
Read packages/community/src/actions/search-actions.ts (from Day 3),
packages/llm/src/client.ts, and packages/llm/src/route-handler.ts.

Enhance search with optional AI summary:
1. In search-actions.ts, add aiSearchSummary(query, results):
   - Takes search query and top 5 results
   - Calls the LLM to generate a 2-3 sentence summary
   - Example: "Found 12 posts about renewable energy. Top results include
     3 solutions from entrepreneurs and 2 fellowship opportunities."
   - Falls back gracefully if LLM unavailable

2. Add to search API response: { posts, profiles, total, aiSummary? }

3. Update the SearchDialog to show the AI summary above results
   when available (subtle, not intrusive)

Keep this optional — search works without AI, AI just enhances it.
```
**Verify**: Search returns AI summary when available, degrades gracefully.

---

#### Sally (Posts) — Post Notifications & Email
**Task**: Set up notification system foundation for post interactions.
**Files**: `packages/db/src/schema.ts` (add notifications table), `packages/community/src/actions/notification-actions.ts`
**PR**: `sally/notifications-foundation`

**Claude Prompt**:
```
Read packages/db/src/schema.ts and packages/community/src/actions/like-actions.ts.

Build the notifications foundation:
1. Add to schema.ts a notifications table:
   - id (uuid), userId (references global_profiles), type (enum: like, comment, share, follow, system)
   - title, message, linkUrl, isRead (boolean, default false), createdAt
   - Create Zod schema and relations

2. Create packages/community/src/actions/notification-actions.ts:
   - createNotification(userId, type, title, message, linkUrl)
   - getNotifications(userId, limit, onlyUnread)
   - markAsRead(notificationId)
   - markAllAsRead(userId)
   - getUnreadCount(userId)

3. Wire into existing actions:
   - When someone likes a post → notify post author
   - When someone comments → notify post author
   - When someone shares → notify post author

4. Create packages/community/src/hooks/use-notifications.ts
   - useNotifications() and useUnreadCount() hooks

Export all from packages/community. Schema change requires db:push.
```
**Verify**: Like/comment creates a notification, hook fetches them.

---

#### Happy (SevaPremi) — Final Polish & Build Verification
**Task**: Complete SevaPremi setup and verify build passes.
**Files**: Various sevapremi files
**PR**: `happy/sevapremi-final`

**Claude Prompt**:
```
Verify SevaPremi app is complete and building:

1. Check all pages exist and render:
   - Home, About, Contact, Community, Login, Signup, Dashboard, directories
2. Run: pnpm turbo run build --filter=sevapremi-website
   - Fix any TypeScript or build errors
3. Verify chat endpoint works (/api/chat)
4. Verify navigation links all point to correct routes
5. Check responsive layout on all pages
6. Ensure globals.css has proper brand colors and dark mode
7. Test auth flow end-to-end (if db is seeded)

Document any issues found and fix them in this PR.
```
**Verify**: `pnpm build` passes for all 3 apps with zero errors.

---

#### Happy-Tester (QA) — Full Regression & Deploy Checklist
**Task**: Complete regression test and create deployment checklist.
**Files**: `docs/qa/regression-d6.md`, `docs/qa/deploy-checklist.md`
**PR**: `happy-tester/regression-deploy`

**Claude Prompt**:
```
Create two documents:

1. docs/qa/regression-d6.md — Full regression test covering ALL features built this sprint:
   - Auth: signup, login, onboarding, password reset, middleware guards
   - Dashboard: overview with stats, my posts, bookmarks, settings, billing UI
   - Community: create/edit/delete posts, comments, likes, bookmarks, shares
   - Directories: all types, filtered views, create from directory
   - Search: Cmd+K, results, AI summary
   - Chat: send/receive, history, suggestions, personalization
   - Recommendations: shows relevant posts
   - Navigation: shared component, mobile, UserMenu, active states
   - Cross-app: posts visible across apps, shared auth
   - Admin: dashboard, users management
   - SevaPremi: all pages render, auth works, community works
   Format: Feature | Test | Steps | Expected | Pass/Fail

2. docs/qa/deploy-checklist.md — Pre-deployment checklist:
   - [ ] pnpm build passes for all 3 apps
   - [ ] pnpm check (TypeScript) passes
   - [ ] db:push run on test DB
   - [ ] db:seed run on test DB
   - [ ] RLS policies applied to test DB (from supabase-rls.sql)
   - [ ] All env vars set in Vercel for each project
   - [ ] db:push:prod run on production DB
   - [ ] db:seed:prod run on production DB
   - [ ] RLS policies applied to production DB
   - [ ] Vercel deploy preview tested
   - [ ] Production deploy verified
```
**Verify**: Both documents are comprehensive and actionable.

---

## Verification Plan

After all 6 days, verify end-to-end:
1. `pnpm install` — clean install
2. `pnpm build` — all 3 apps build successfully
3. `pnpm check` — TypeScript clean
4. `pnpm db:push` — schema applied to test DB
5. `pnpm db:seed` — seed data applied
6. `pnpm dev` — all 3 apps start on ports 3000, 3001, 3002
7. Manual testing per regression document
8. Merge pre-main → main after all tests pass
9. Deploy to Vercel (10xGrowth + SaSarjan initially, SevaPremi when Vercel project is created)
