---
title: "@platform/db"
section: "Packages"
order: 0
---

# @platform/db

Shared database layer for the entire monorepo. Provides Drizzle ORM schema, Zod validation schemas, and Supabase storage helpers.

## Location

`packages/db/src/`

## Dual Export Strategy

| Import | Environment | Contents |
|---|---|---|
| `@platform/db` | Client-safe | Schema types, Zod schemas, enums, type exports |
| `@platform/db/server` | Server-only | Drizzle db client, Supabase storage helpers, seed utilities |

> **Never import `@platform/db/server` in client components.** It requires `DATABASE_URL` and Node.js APIs.

## Key Files

| File | Purpose | Size |
|---|---|---|
| `schema.ts` | All 24 table definitions, enums, relations | ~412 lines |
| `db.ts` | Drizzle client initialization (`DATABASE_URL`) | Small |
| `storage.ts` | Supabase file storage helpers | Small |
| `seed.ts` | Seed data for apps, profile types, permissions | ~14KB |
| `server.ts` | Barrel export for server-only code | Small |
| `index.ts` | Barrel export for client-safe code | Small |

## Tables (24)

### Legacy

| Table | Columns | Notes |
|---|---|---|
| `subscribers` | id, email, createdAt | Newsletter signups |
| `inquiries` | id, name, email, phone, message, createdAt | Contact form submissions |

### Multi-App Identity

| Table | Columns | Notes |
|---|---|---|
| `apps` | id, slug, name, domain | Registry of all platform apps |
| `profileTypes` | id, slug, label | Extensible profile type definitions |
| `globalProfiles` | id (= auth.users.id), fullName, email, phone, avatarUrl, dateOfBirth, location, isAdmin | One per user, shared across all apps |
| `userProfiles` | id, userId, appId, profileTypeId, title, bio, organization, metadata, isPrimary | Many per user, scoped to app + type |
| `userAppMemberships` | id, userId, appId, role, joinedAt | Tracks which apps a user has joined |

### Community

| Table | Columns | Notes |
|---|---|---|
| `posts` | id, userId, appId, parentPostId, title, description, imageUrl, linkUrl, postType, visibility, metadata, profileTypeId, userProfileId, isCrossApp, slug, likesCount, sharesCount, commentsCount | Supports 12 post types |
| `comments` | id, postId, userId, commentText | Cascade delete on post |
| `likes` | id, postId, userId | Cascade delete on post |
| `shares` | id, postId, userId, appId | Cross-app sharing support |
| `bookmarks` | id, postId, userId | User bookmarks |
| `postTypePermissions` | id, profileTypeId, postType | Links profile types to allowed post types |

### Circles

| Table | Columns | Notes |
|---|---|---|
| `circles` | id, appId, creatorId, title, description, category, status, location, state, city, targetMembers, imageUrl, metadata | Collective action groups |
| `circleMemberships` | id, circleId, userId, role | Member roles within circles |
| `circleMilestones` | id, circleId, title, description, targetDate, status, sortOrder | Milestone tracking |
| `circleFunds` | id, circleId, targetAmount, raisedAmount, currency, isActive | Fundraising targets |
| `donations` | id, circleId, userId, amount, razorpayOrderId, razorpayPaymentId, status | Payment tracking |
| `userPoints` | id, userId, appId, action, points, referenceId | Gamification points |

### Wallet

| Table | Columns | Notes |
|---|---|---|
| `wallets` | id, userId, balance (default 4), plan | User wallet with credits |
| `walletTransactions` | id, walletId, amount, type, description | Credit/debit history |

## Enums

| Enum | Values |
|---|---|
| `POST_TYPES` | knowledge, story, idea, event, job, internship, fellowship, investment, solution, learning, problem, circle_update |
| `visibilityEnum` | public, private, draft, unlisted |
| `circleCategoryEnum` | environment, education, health, sanitation, womens_empowerment, rural_development |
| `circleStatusEnum` | 4 statuses (draft, active, completed, archived) |
| `circleMemberRoleEnum` | creator, admin, member |
| `milestoneStatusEnum` | pending, in_progress, completed |
| `profileTypeEnum` | entrepreneur, investor, student, professional, volunteer, organizer, donor, ngo |

## Zod Schemas

Insert and update variants exist for all major tables:

```ts
// Example usage
import { insertPostSchema, updatePostSchema } from "@platform/db";
```

### Per-Post-Type Metadata Schemas

Each post type defines its own metadata shape:

| Schema | Key Fields |
|---|---|
| `knowledgeMetadata` | topic, tags, source |
| `eventMetadata` | date, location, registrationUrl |
| `jobMetadata` | company, role, location, salary |
| `internshipMetadata` | company, duration, stipend |
| `fellowshipMetadata` | organization, duration, stipend |
| `investmentMetadata` | amount, sector, stage |
| `solutionMetadata` | problemId, approach |
| `learningMetadata` | topic, resourceType, level |
| `problemMetadata` | domain, severity, scope |
| `circleUpdateMetadata` | circleId, milestoneId, updateType |

## Database Management

```bash
# Development (uses .env.local)
pnpm db:push          # Push schema to test database
pnpm db:seed          # Seed test database

# Production (uses .env.production)
pnpm db:push:prod     # Push schema to production database
pnpm db:seed:prod     # Seed production database
```

> **Always run both test and prod** after a schema change to keep databases in sync.

## RLS Note

Row Level Security is managed directly in the Supabase SQL editor, not via Drizzle. API routes using `DATABASE_URL` bypass RLS; only Supabase JS client calls from the browser are subject to RLS policies.
