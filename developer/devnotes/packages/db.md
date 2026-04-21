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
| `@platform/db/server` | Server-only | Drizzle db client, Supabase storage helpers, CreditManager, seed utilities |

> **Never import `@platform/db/server` in client components.** It requires `DATABASE_URL` and Node.js APIs.

## Key Files

| File | Purpose | Size |
|---|---|---|
| `schema.ts` | All 51 table definitions, enums, relations | ~1025 lines |
| `public-id.ts` | `generatePublicId()` + `parsePublicId()` — 8-char base62 URL token helpers | Small |
| `db.ts` | Drizzle client initialization (`DATABASE_URL`) | Small |
| `storage.ts` | Supabase file storage helpers | Small |
| `seed.ts` | Seed data for apps, profile types, permissions | ~14KB |
| `credit-manager.ts` | Credit deduction/balance management logic | Small |
| `server.ts` | Barrel export for server-only code | Small |
| `index.ts` | Barrel export for client-safe code | Small |

## Tables (51)

### Legacy

| Table | Columns | Notes |
|---|---|---|
| `subscribers` | id, email, createdAt | Newsletter signups |
| `inquiries` | id, name, email, phone, message, createdAt | Contact form submissions |

### Multi-App Identity

| Table | Columns | Notes |
|---|---|---|
| `apps` | id, slug, name, domain, createdAt | Registry of all platform apps |
| `profileTypes` | id, slug, label | Extensible profile type definitions |
| `globalProfiles` | id (= auth.users.id), fullName, email, phone, avatarUrl, dateOfBirth, location, isAdmin | One per user, shared across all apps |
| `userProfiles` | id, userId, appId, profileTypeId, title, bio, organization, metadata, **publicId**, isPrimary | Many per user, scoped to app + type. `publicId` = 8-char base62 stable URL token |
| `userAppMemberships` | id, userId, appId, role, joinedAt | Tracks which apps a user has joined |

### Community

| Table | Columns | Notes |
|---|---|---|
| `posts` | id, userId, appId, parentPostId, **relationshipType**, **circleId**, title, description, imageUrl, linkUrl, postType, visibility, metadata, profileTypeId, userProfileId, isCrossApp, slug, **publicId**, likesCount, sharesCount, commentsCount, responsesEnabled, responsesCount, isJourney | Supports 12 post types. `publicId` = 8-char base62 stable URL token. `circleId` ties circle_update posts to their circle; `relationshipType` (solves/responds/forks/repost) links parent↔child posts |
| `comments` | id, postId, userId, commentText | Cascade delete on post |
| `likes` | id, postId, userId | Cascade delete on post |
| `shares` | id, postId, userId, appId | Cross-app sharing support |
| `bookmarks` | id, postId, userId | User bookmarks |
| `postTypePermissions` | id, profileTypeId, postType | Links profile types to allowed post types |
| **`postResponses`** | id, postId, userId?, appId, name, email, phone?, message?, responseData (JSONB), status | Registrations/applications/responses. UNIQUE(postId, email) |

### Responses, Journeys & Notifications

| Table | Columns | Notes |
|---|---|---|
| **`postJourneys`** | id, postId (unique), userId, stage | Lifecycle tracking: draft/active/in_progress/completed/archived |
| **`journeyUpdates`** | id, journeyId, stage, note | Timeline of stage transitions and notes |
| **`notifications`** | id, userId, appId, type, title, body?, link?, isRead, metadata | In-app notifications (new_response, response_confirmed, journey_stage_change) |

### Circles

| Table | Columns | Notes |
|---|---|---|
| `circles` | id, appId, creatorId, title, slug (UNIQUE), description, category, status, location, state, city, targetMembers, imageUrl, metadata, **primaryCategoryId**, **primaryLocationId**, **publicId**, **startDate**, **endDate**, **parentCircleId**, **visibility** | Collective action groups. `publicId` = 8-char base62 stable URL token. `startDate`/`endDate` define cycle bounds. `parentCircleId` links renewed cycle to predecessor. `visibility`: public/private. `primaryCategoryId`/`primaryLocationId` nullable (null = virtual/global circle). FK constraints managed in Supabase |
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

### Taxonomy

| Table | Columns | Notes |
|---|---|---|
| `categories` | id, parentId, slug, label, labelHi, icon, color, level, sortOrder, isActive | Self-referential tree (level 0=root, 1=sub, 2=tertiary). `parentId` FK managed in Supabase |
| `locations` | id, parentId, type, name, nameHi, code, slug, tier, featured, lat `numeric(9,6)`, lng `numeric(10,6)` | Self-referential tree. Rural chain: country→state→district→subdistrict→gram_panchayat→village. Urban chain: municipal_corp→zone→ward→locality. Slug unique per `(slug, parentId)`. Indexed on parentId and type. |
| `pincodes` | id, code (UNIQUE), primaryLocationId, officeName, districtName, stateName, lat, lng | India Post 6-digit pincodes. Not part of the location tree — stored separately because pincodes don't map 1:1 to admin hierarchy. Indexed on code and primaryLocationId. |
| `pincodeLinkLocations` | pincodeId + locationId (composite PK) | M2M: pincodes ↔ locations (one pincode can span multiple wards/localities) |
| `circleCategories` | circleId + categoryId (composite PK), isPrimary | M2M: circles ↔ categories |
| `circleLocations` | circleId + locationId (composite PK), isPrimary | M2M: circles ↔ locations |
| `postCategories` | postId + categoryId (composite PK), isPrimary | M2M: posts ↔ categories |
| `postLocations` | postId + locationId (composite PK), isPrimary | M2M: posts ↔ locations |

### Tags

| Table | Columns | Notes |
|---|---|---|
| `tags` | id, slug (UNIQUE), label, kind, useCount | Shared tag dictionary (general/skill/cause/topic) |
| `postTags` | postId + tagId (composite PK) | M2M: posts ↔ tags |
| `circleTags` | circleId + tagId (composite PK) | M2M: circles ↔ tags |

### Impact Tracking

| Table | Columns | Notes |
|---|---|---|
| `impactMetrics` | id, circleId, milestoneId?, metricType, value, unit, recordedDate, proofUrl, notes, recordedBy | Quantified outcomes per circle/milestone (beneficiaries_count, volunteer_hours, trees_planted, waste_kg, funds_distributed) |
| `milestoneProofs` | id, milestoneId, type, url, storagePath, caption, uploadedBy, verifiedBy? | Photo/video/doc evidence attached to milestones |

### Follow Graph

| Table | Columns | Notes |
|---|---|---|
| `follows` | followerId + targetType + targetId (composite PK) | Polymorphic: follow a user, circle, category, or location |

### Changemaker Interviews

| Table | Columns | Notes |
|---|---|---|
| `changemakerInterviews` | id, userId (UNIQUE), appId, handle (UNIQUE), displayName, tagline, photoUrl, introVideoUrl, introVideoKind, locationText, focusAreas (jsonb), isFeatured, visibility, summary, publishedAt, timestamps | 1 per user. `is_featured` admin-only |
| `interviewSections` | id, interviewId, kind, title, description, position, timestamps | Cascade delete from interview |
| `interviewEntries` | id, sectionId, title, body, kind, startDate, endDate, position, metadata (jsonb), timestamps | Cascade delete from section |
| `interviewMedia` | id, entryId?, interviewId?, kind, url, storagePath, thumbnailUrl, transcriptText, durationSec, position, createdAt | Optional FK to entry or interview |
| `interviewLinks` | id, entryId?, interviewId?, url, label, iconUrl, position, createdAt | Optional FK |
| `interviewTags` | id, slug (UNIQUE), label, kind | Global dictionary (skill/cause/focus_area) |
| `interviewTagMap` | interviewId + tagId (composite PK) | M2M join |
| `interviewAmaQuestions` | id, interviewId, askerId, question, status, upvoteCount, createdAt, answeredAt | status: pending/answered/hidden |
| `interviewAmaAnswers` | id, questionId (UNIQUE), interviewId, kind, body, mediaUrl, timestamps | One answer per question |
| `interviewAmaUpvotes` | questionId + userId (composite PK) | Deduplication |
| `interviewInvites` | id, inviterId, appId, inviteeEmail, inviteeName, personalNote, token (UNIQUE), status, acceptedInterviewId?, expiresAt, acceptedAt, createdAt | Crypto token with TTL |
| `interviewVersions` | id, interviewId, changedBy, snapshot (jsonb), changeNote, createdAt | Full tree snapshot before mutations |

## Enums

| Enum | Values |
|---|---|
| `POST_TYPES` | knowledge, story, idea, event, job, internship, fellowship, investment, solution, learning, problem, circle_update |
| `visibilityEnum` | public, private, draft, unlisted |
| `circleCategoryEnum` | environment, education, health, sanitation, womens_empowerment, rural_development |
| `circleStatusEnum` | 5 statuses (draft, active, completed, renewed, archived) |
| `circleMemberRoleEnum` | creator, admin, coordinator, member |
| `milestoneStatusEnum` | pending, in_progress, completed |
| `profileTypeEnum` | entrepreneur, investor, student, professional, volunteer, organizer, donor, ngo |
| **`responseStatusEnum`** | pending, confirmed, cancelled |
| **`journeyStageEnum`** | draft, active, in_progress, completed, archived |
| **`notificationTypeEnum`** | new_response, response_confirmed, journey_stage_change |
| **`locationTypeEnum`** | country, state, district, subdistrict, gram_panchayat, village (rural) + municipal_corp, zone, ward, locality (urban) + city, town (legacy/generic) |
| **`tagKindEnum`** | general, skill, cause, topic |
| **`followTargetTypeEnum`** | user, circle, category, location |

## Public ID Utilities

Exported from `@platform/db` (client-safe):

| Function | Signature | Purpose |
|---|---|---|
| `generatePublicId()` | `() => string` | Returns a random 8-char base62 token (`[0-9a-zA-Z]{8}`) for use as a stable URL identifier |
| `parsePublicId(token)` | `(token: string) => string \| null` | Extracts the public ID from a `slug-pubid` URL token (e.g. `waste-warriors-a3f9k2q8` → `a3f9k2q8`). Returns `null` if the last segment isn't a valid 8-char base62 string. |

Use `generatePublicId()` when inserting new circles, posts, or user profiles. Use `parsePublicId()` in route handlers to resolve entities from URL params.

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

### Taxonomy Schemas

| Schema | Key Fields |
|---|---|
| `insertCategorySchema` / `updateCategorySchema` | parentId?, slug, label, labelHi?, icon?, color?, level, sortOrder |
| `insertLocationSchema` / `updateLocationSchema` | parentId?, type, name, nameHi?, code?, slug?, tier?, featured?, lat?, lng? |
| `insertPincodeSchema` / `updatePincodeSchema` | code, primaryLocationId?, officeName?, districtName?, stateName?, lat?, lng? |
| `insertPincodeLinkLocationSchema` | pincodeId, locationId |
| `insertCircleCategorySchema` | circleId, categoryId, isPrimary |
| `insertCircleLocationSchema` | circleId, locationId, isPrimary |
| `insertPostCategorySchema` | postId, categoryId, isPrimary |
| `insertPostLocationSchema` | postId, locationId, isPrimary |
| `insertTagSchema` | slug, label, kind |
| `insertPostTagSchema` | postId, tagId |
| `insertCircleTagSchema` | circleId, tagId |
| `insertImpactMetricSchema` | circleId, milestoneId?, metricType, value, unit?, recordedDate?, proofUrl?, notes?, recordedBy? |
| `insertMilestoneProofSchema` | milestoneId, type, url, storagePath?, caption?, uploadedBy, verifiedBy? |
| `insertFollowSchema` | followerId, targetType, targetId |

### Response / Journey / Notification Schemas

| Schema | Key Fields |
|---|---|
| `insertPostResponseSchema` | postId, userId?, appId, name, email, phone?, message?, responseData, status |
| `insertPostJourneySchema` | postId, userId, stage |
| `insertJourneyUpdateSchema` | journeyId, stage, note |
| `insertNotificationSchema` | userId, appId, type, title, body?, link?, isRead, metadata |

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
