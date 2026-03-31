---
title: "Environment Variables"
section: "Global Configuration"
order: 1
---

# Environment Variables

## Required Variables

| Variable | Required | Purpose |
|----------|----------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL (public, embedded in client bundle) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anonymous key (public, embedded in client bundle) |
| `DATABASE_URL` | Yes | PostgreSQL connection string for API routes and `db:push` |
| `RESEND_API_KEY` | Optional | Email sending via Resend |

## Per-App Env Strategy

Each app maintains two environment files:

| File | Environment | Supabase Project |
|------|-------------|------------------|
| `.env.local` | Test / Development | sasarjan-test |
| `.env.production` | Live / Production | sasarjan-live |

Both files live inside the app directory (e.g., `apps/10xgrowth/.env.local`).

All apps share the same Supabase project, so the `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` values are identical across apps within the same environment.

## turbo.json Env Passthrough

The `env` array in `turbo.json` tells Turborepo which environment variables affect the build output. Turbo uses these to compute cache keys:

```json
{
  "tasks": {
    "build": {
      "env": [
        "NEXT_PUBLIC_SUPABASE_URL",
        "NEXT_PUBLIC_SUPABASE_ANON_KEY",
        "DATABASE_URL",
        "RESEND_API_KEY"
      ]
    }
  }
}
```

If any of these values change, Turbo invalidates the build cache. This is also required for Vercel to pass the variables through to the Turbo build process.

## Vercel Setup

All environment variables must be added in each Vercel project's settings:

1. Go to **Settings > Environment Variables** in the Vercel dashboard.
2. Add each variable for the appropriate environments (Production, Preview, Development).
3. Since 10xgrowth and sasarjan are separate Vercel projects, you must add the variables to **both** projects independently.

## Database Commands and dotenv-cli

Database scripts use `dotenv-cli` to load the correct `.env` file before running Drizzle commands:

| Command | Env File Loaded |
|---------|----------------|
| `pnpm db:push` | `apps/10xgrowth/.env.local` |
| `pnpm db:push:prod` | `apps/10xgrowth/.env.production` |
| `pnpm db:seed` | `apps/10xgrowth/.env.local` |
| `pnpm db:seed:prod` | `apps/10xgrowth/.env.production` |

The `.env` files are loaded from the `apps/10xgrowth/` directory specifically because that is the canonical location for database credentials. Since all apps share the same Supabase project, only one copy of the credentials is needed.

## Adding a New Variable

1. Add the variable to each app's `.env.local` and `.env.production`.
2. If it affects build output, add it to the `env` array in `turbo.json`.
3. Add it to each Vercel project's environment settings.
4. Document it in this file.
