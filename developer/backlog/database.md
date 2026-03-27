---
title: "Database Backlog"
updated: "2026-03-27"
---

# Database Backlog

## High Priority

### Add book_interest Table to Drizzle Schema
- **Priority:** high
- **Status:** not-started
- **Description:** SaSarjan's `/api/book-interest` route writes to a `book_interest` table that exists only in Supabase — not tracked in Drizzle schema. No type safety or Zod validation.
- **Scope:** `packages/db/src/schema.ts`, `apps/sasarjan/src/app/api/book-interest/route.ts`

### Database Indexes
- **Priority:** high
- **Status:** not-started
- **Description:** Add indexes on frequently queried columns: posts.appId, posts.postType, posts.userId, circles.appId, circles.category, user_profiles.appId+userId.
- **Scope:** `packages/db/src/schema.ts`

## Medium Priority

### Migration Strategy
- **Priority:** medium
- **Status:** not-started
- **Description:** Currently using push-only mode (no versioned migrations). Consider adopting Drizzle migrations for better schema version control.
- **Scope:** `drizzle.config.ts`, new `migrations/` directory

### RLS Policy Documentation
- **Priority:** medium
- **Status:** not-started
- **Description:** Document all RLS policies applied in Supabase SQL editor. Currently these exist only in the Supabase dashboard with no source control.
- **Scope:** New `packages/db/rls/` directory with SQL files

### Backup Strategy
- **Priority:** medium
- **Status:** not-started
- **Description:** Set up automated database backups. Supabase Pro plan includes point-in-time recovery; document the process.
- **Scope:** Documentation, Supabase dashboard config

## Low Priority

### Soft Delete Pattern
- **Priority:** low
- **Status:** not-started
- **Description:** Consider adding `deletedAt` columns for soft deletes instead of hard deletes on posts, circles, comments.
- **Scope:** `packages/db/src/schema.ts`, all action files
