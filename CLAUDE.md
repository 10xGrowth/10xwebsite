# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start Next.js development server
npm run build      # Production build
npm run start      # Start production server
npm run check      # TypeScript type checking (no build output)
npm run db:push    # Push Drizzle schema to PostgreSQL database
```

There is no test suite configured.

## Architecture

This is a **Next.js 15 App Router** marketing website for 10xGrowth, a B2B consulting company.

### Multi-app identity system

The database schema is designed to be **shared across multiple apps** (10xgrowth.com, sasarjan.com, talentexcel.com). Key tables:

- `apps` — Registry of all apps (slug, name, domain)
- `profile_types` — Extensible types: entrepreneur, investor, student, professional
- `global_profiles` — One per user (keyed by `auth.users.id`), shared across all apps
- `user_profiles` — Many per user, scoped to an app + type. Users can have **multiple profiles of the same type** (e.g. two student profiles)
- `user_app_memberships` — Tracks which apps a user has joined

Authentication uses **Supabase Auth** (shared across all apps). On signup, a `global_profile`, `user_app_membership`, and initial `user_profile` are created.

### Page structure pattern

Pages in `src/app/` are thin wrappers that export metadata and render a single view component:

```
src/app/about/page.tsx  →  imports src/views/About.tsx
src/app/page.tsx        →  imports src/views/Home.tsx
```

All substantial page content lives in `src/views/`. This keeps Next.js route files minimal.

### Path aliases

- `@/*` → `src/*`
- `@shared/*` → `shared/*`

### Shared module (`shared/`)

Contains code used by both client and server:

- `shared/schema.ts` — Drizzle ORM table definitions (subscribers, inquiries, apps, profile_types, global_profiles, user_profiles, user_app_memberships) and Zod schemas
- `shared/routes.ts` — Typed API contract object defining endpoint methods, paths, and input/response schemas

### Data layer

- **Client-side mutations** (`src/hooks/use-contact.ts`, `src/hooks/use-newsletter.ts`): POST to API routes for form submissions.
- **API routes** (`src/app/api/contact/route.ts`, `src/app/api/newsletter/route.ts`): Use Drizzle + PostgreSQL via `src/lib/storage.ts`.
- **Profile hooks** (`src/hooks/use-profile.ts`): Read/write global profiles and user profiles directly via Supabase JS client.

### Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anon key |
| `DATABASE_URL` | Yes | PostgreSQL connection string for API routes and `db:push` |

### UI components

`src/components/ui/` contains shadcn/ui components — do not manually edit these; regenerate via the shadcn CLI if updates are needed.

Custom shared components are in `src/components/`: `Navigation`, `Footer`, `ServiceCard`, `AuthLayout`, `Providers`.

`Providers` wraps the app with TanStack Query, Radix `TooltipProvider`, and a scroll-to-top effect on route change.

### Styling

Tailwind CSS v3 with `tailwindcss-animate`. Fonts are loaded from Google Fonts in `src/app/layout.tsx`.
