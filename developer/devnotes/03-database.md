---
title: "Database"
section: "Global Configuration"
order: 3
---

# Database

## Drizzle ORM Setup

- **Config file**: `drizzle.config.ts` at repo root
- **Schema location**: `packages/db/src/schema.ts`
- **Dialect**: PostgreSQL
- **Env loading**: Uses `dotenv-cli` to load the correct `.env` file before running Drizzle commands

```ts
// drizzle.config.ts
export default defineConfig({
  schema: "./packages/db/src/schema.ts",
  out: "./migrations/",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
```

## Push Workflow

Schema changes are applied using **push mode** (not versioned migrations):

```bash
# 1. Push to test database
pnpm db:push

# 2. Push to production database
pnpm db:push:prod

# Always run BOTH after any schema change
```

| Command | Env File | Target |
|---------|----------|--------|
| `pnpm db:push` | `apps/10xgrowth/.env.local` | Test DB (sasarjan-test) |
| `pnpm db:push:prod` | `apps/10xgrowth/.env.production` | Production DB (sasarjan-live) |

> **Important**: Always push to both databases after schema changes to keep them in sync.

## No Migrations Directory

The project uses **push-only mode**. While `drizzle.config.ts` points to `./migrations/`, this directory does not exist and no versioned migration files are generated. All schema changes are applied directly via `drizzle-kit push`.

## Seed Workflow

```bash
# Seed test database
pnpm db:seed

# Seed production database
pnpm db:seed:prod
```

The seed script (`packages/db/src/seed.ts`) populates:

| Data | Details |
|------|---------|
| **Apps** | 4 apps: 10xgrowth, sasarjan, talentexcel, sevapremi |
| **Profile types** | 8 types: entrepreneur, investor, student, professional, etc. |
| **Post type permissions** | Which profile types can create which post types |
| **SevaPremi demo circles** | 4 circles with members, milestones, funds, and posts |
| **Interview tags** | 12 global tags (environment, education, health, women's empowerment, rural dev, etc.) |
| **SevaPremi demo interview** | 1 featured interview (Ishani Nair) with 7 sections, 6 entries, 3 links, 3 AMA questions |

## Row Level Security (RLS)

RLS is managed **directly in Supabase**, not via Drizzle:

- Drizzle only creates tables and columns.
- RLS policies must be applied manually in the **Supabase SQL editor**.
- Policies must be applied separately for each database (test and live).
- **API routes** using `DATABASE_URL` (server-side) **bypass RLS**.
- **Supabase JS client** calls (browser-side) **are subject to RLS**.

This means:

- Server-side API routes have full database access regardless of RLS policies.
- Client-side queries through the Supabase JS SDK are restricted by RLS policies.
- When adding new tables, remember to create RLS policies in both the test and production Supabase dashboards.

## Schema Overview

The schema defines **39 tables** organized into functional groups:

### Legacy Tables

| Table | Purpose |
|-------|---------|
| `subscribers` | Newsletter subscribers |
| `inquiries` | Contact form submissions |

### Multi-App Identity

| Table | Purpose |
|-------|---------|
| `apps` | Registry of all apps (slug, name, domain, createdAt) |
| `profileTypes` | Extensible types: entrepreneur, investor, student, professional |
| `globalProfiles` | One per user (keyed by `auth.users.id`), shared across all apps |
| `userProfiles` | Many per user, scoped to an app + profile type |
| `userAppMemberships` | Tracks which apps a user has joined |

### Community

| Table | Purpose |
|-------|---------|
| `posts` | Community posts (12 types). Includes `responsesEnabled`, `responsesCount`, `isJourney` flags |
| `comments` | Comments on posts |
| `likes` | Post likes |
| `shares` | Post shares |
| `bookmarks` | Bookmarked posts |
| `postTypePermissions` | Which profile types can create which post types |
| `postResponses` | Responses/registrations/applications on posts (name, email, phone, message, status) |

### Journeys & Notifications

| Table | Purpose |
|-------|---------|
| `postJourneys` | Lifecycle tracking for posts (stage: draft/active/in_progress/completed/archived) |
| `journeyUpdates` | Timeline entries for journey stage changes and notes |
| `notifications` | In-app notifications (type, title, body, link, isRead) |

### Circles (SevaPremi)

| Table | Purpose |
|-------|---------|
| `circles` | Circle definitions (name, description, category, location) |
| `circleMemberships` | User memberships in circles (role: creator/admin/member) |
| `circleMilestones` | Goal milestones within circles |
| `circleFunds` | Financial tracking for circles |
| `donations` | Individual donation records |
| `userPoints` | Gamification points for users |

### Wallet

| Table | Purpose |
|-------|---------|
| `wallets` | User wallet balances |
| `walletTransactions` | Transaction history (credits, debits) |

### Taxonomy (SevaPremi)

| Table | Purpose |
|-------|---------|
| `categories` | Self-referential category tree (level 0=root, 1=sub, 2=tertiary) |
| `locations` | Self-referential location tree. Rural: country→state→district→subdistrict→gram_panchayat→village. Urban: municipal_corp→zone→ward→locality. `lat`/`lng` stored as `numeric`. Slug unique per (slug, parentId). |
| `pincodes` | India Post 6-digit pincodes, linked to nearest location. Not hierarchical — stored separately because one pincode can span multiple localities. |
| `pincodeLinkLocations` | M2M junction: pincodes ↔ locations |
| `circleCategories` | M2M: circles ↔ categories |
| `circleLocations` | M2M: circles ↔ locations |
| `postCategories` | M2M: posts ↔ categories |
| `postLocations` | M2M: posts ↔ locations |
| `tags` | Shared tag dictionary (general/skill/cause/topic) |
| `postTags` | M2M: posts ↔ tags |
| `circleTags` | M2M: circles ↔ tags |
| `impactMetrics` | Quantified outcomes per circle/milestone |
| `milestoneProofs` | Evidence attached to milestones |
| `follows` | Polymorphic follow graph (user/circle/category/location) |

### Changemaker Interviews (SevaPremi)

| Table | Purpose |
|-------|---------|
| `changemakerInterviews` | Header record — one per user. `user_id` UNIQUE, `handle` UNIQUE, `visibility` (draft/public/unlisted), `is_featured` (admin-only) |
| `interviewSections` | Ordered sections within an interview (kind: past/present/future/support_requested/support_offered/links/ama/custom) |
| `interviewEntries` | Timeline cards inside a section (kind: text/video/audio/image/link/milestone) |
| `interviewMedia` | Media attached to entries or interview header (upload path + optional embed URL) |
| `interviewLinks` | External links at interview or entry level |
| `interviewTags` | Global tag dictionary (slug + label + kind: skill/cause/focus_area) |
| `interviewTagMap` | M2M join between interviews and tags |
| `interviewAmaQuestions` | Public questions with upvote count and status (pending/answered/hidden) |
| `interviewAmaAnswers` | One answer per question (UNIQUE on questionId), supports text/embed/media |
| `interviewAmaUpvotes` | Deduplicated upvotes (composite PK: questionId + userId) |
| `interviewInvites` | Invite tokens with TTL, status, and accepted interview reference |
| `interviewVersions` | Full JSON snapshot of interview tree before each mutation (audit trail) |

## Package Exports

- **`@platform/db`** — Client-safe exports: schema types, Zod validation schemas. Safe to import in browser code.
- **`@platform/db/server`** — Server-only exports: Drizzle db client, storage utilities. Requires Node.js runtime. Only import in API routes and server components.
