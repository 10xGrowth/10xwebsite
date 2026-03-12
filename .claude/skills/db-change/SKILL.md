---
name: db-change
description: Schema change workflow for Drizzle + Supabase
user-invocable: true
---

# Database Schema Change Workflow

## 1. Edit the Drizzle schema
- Schema files live in `packages/db/src/schema/`
- Follow existing patterns for table definitions, relations, and enums
- Remember: this schema is **shared across all apps** (10xgrowth, sasarjan, etc.)

## 2. Update Zod schemas (if applicable)
- If the table has a corresponding Zod schema in `packages/db/`, update it to match
- Ensure client-safe exports in `packages/db/src/index.ts` reflect any new types

## 3. Update server exports (if applicable)
- If new queries or mutations are needed, add them in `packages/db/src/server/`
- These are only importable via `@platform/db/server` (server-only)

## 4. Push schema to database
```bash
pnpm db:push
```
This uses the `DATABASE_URL` from the root `.env` or app `.env.local`.

## 5. Verify
- Run `pnpm check` — no type errors across all apps and packages
- Run `pnpm build` — all apps build successfully
- Test affected features in both apps if the change touches shared tables

## Caution
- The database is shared across multiple apps — changes affect ALL apps
- Never drop columns or tables without confirming they're unused across every app
- The `apps`, `global_profiles`, `user_profiles`, and `user_app_memberships` tables are core multi-app tables — modify with extreme care
