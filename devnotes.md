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
