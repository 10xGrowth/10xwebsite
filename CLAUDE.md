# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev                    # Start all apps in dev mode
pnpm build                  # Production build (all apps)
pnpm check                  # TypeScript type checking
pnpm db:push                # Push Drizzle schema to PostgreSQL database

# Filter to a single app:
pnpm turbo run dev --filter=10xgrowth-website
pnpm turbo run build --filter=10xgrowth-website
```

There is no test suite configured.

## Architecture

This is a **Turborepo monorepo** hosting multiple Next.js 15 App Router marketing websites that share a Supabase project and PostgreSQL database.

### Monorepo Structure

```
├── apps/
│   └── 10xgrowth/          # 10xGrowth marketing website (Next.js 15)
├── packages/
│   ├── db/                  # @platform/db — Drizzle schema, db client, storage
│   ├── auth/                # @platform/auth — Supabase auth, hooks, Login/Signup/Profile/Dashboard
│   ├── ui/                  # @platform/ui — shadcn/ui components, Providers, queryClient, utils
│   ├── config/              # @platform/config — AppConfig interface, AppConfigProvider context
│   ├── api-contract/        # @platform/api-contract — Typed API route contract
│   └── tailwind-config/     # @platform/tailwind-config — Shared Tailwind preset
├── turbo.json
├── pnpm-workspace.yaml
└── drizzle.config.ts
```

### Internal packages (no build step)

Packages use TypeScript source directly — no bundler. Next.js transpiles them via `transpilePackages` in `next.config.ts`.

### App identity via React Context

Each app defines `src/config.ts` satisfying the `AppConfig` interface from `@platform/config`. The app's `layout.tsx` wraps children in `<AppConfigProvider config={appConfig}>`. All shared packages call `useAppConfig()` for the slug — no hardcoded defaults.

### Multi-app identity system

The database schema is **shared across multiple apps** (10xgrowth.com, sasarjan.com, talentexcel.com). Key tables in `@platform/db`:

- `apps` — Registry of all apps (slug, name, domain)
- `profile_types` — Extensible types: entrepreneur, investor, student, professional
- `global_profiles` — One per user (keyed by `auth.users.id`), shared across all apps
- `user_profiles` — Many per user, scoped to an app + type
- `user_app_memberships` — Tracks which apps a user has joined

Authentication uses **Supabase Auth** (shared across all apps) via `@platform/auth`.

### Page structure pattern

Pages in `apps/<app>/src/app/` are thin wrappers that export metadata and render a view component from `src/views/`.

### Path aliases

- `@/*` → `./src/*` (within each app)

### Package imports

- `@platform/db` — Client-safe exports (schema types, Zod schemas)
- `@platform/db/server` — Server-only exports (db client, storage — requires Node.js)
- `@platform/ui` — Barrel exports (cn, Providers, queryClient, useToast)
- `@platform/ui/components/<name>` — Individual shadcn/ui components
- `@platform/auth` — Auth hooks, views (Login, Signup, Dashboard, Profile, AuthLayout)
- `@platform/config` — AppConfig type, AppConfigProvider, useAppConfig
- `@platform/api-contract` — API route contract

### Data layer

- **Client-side mutations** (`apps/<app>/src/hooks/use-contact.ts`, `use-newsletter.ts`): POST to API routes.
- **API routes** (`apps/<app>/src/app/api/`): Use `@platform/db/server` for database operations.
- **Profile hooks** (`@platform/auth`): Read/write profiles via Supabase JS client, scoped by `useAppConfig().slug`.

### Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anon key |
| `DATABASE_URL` | Yes | PostgreSQL connection string for API routes and `db:push` |

Set in each app's `.env.local` file.

### UI components

`packages/ui/src/components/` contains shadcn/ui components — do not manually edit these; regenerate via the shadcn CLI if updates are needed.

App-specific components (Navigation, Footer, ServiceCard, sections/) live in `apps/<app>/src/components/`.

### Styling

Tailwind CSS v3 with shared preset from `@platform/tailwind-config`. Each app owns its `globals.css` with brand-specific CSS variables. Fonts are loaded from Google Fonts in each app's `layout.tsx`.

### Adding a new app

1. Copy an existing app directory as template
2. Customize `src/config.ts` (slug, name, domain, logo, navLinks)
3. Customize `src/app/globals.css` (brand colors)
4. Add app-specific views, components, and assets
5. All auth/profile/UI comes from shared packages
