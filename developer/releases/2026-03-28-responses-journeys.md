---
title: "Community Responses + Journey System"
status: "draft"
created: "2026-03-28"
released: ""
version: "2026-03-28"
commits: 0
contributors: []
apps:
  - sasarjan
packages:
  - db
  - community
  - ui
---

# Community Responses + Journey System

## Summary

Added a **generic post response system** and **journey tracking** to the community package, enabling any post type to collect responses (registrations, applications, interest) and track lifecycle stages.

## Changes

### Post Response System
- New `post_responses` table with duplicate prevention (UNIQUE on post_id + email)
- Configurable CTA per post type: "Register" for events, "Apply" for jobs, "Respond" for stories, etc.
- `ResponseFormDialog` — modal form with auto-fill for authenticated users, guest support
- `ResponsesList` — table/card view with status management (pending/confirmed/cancelled) + CSV export
- Rate limiting: 5 responses per email per hour
- Response count badge on `PostCard` in the feed

### Post Detail Page
- New `/community/[postId]` route (sasarjan)
- Full post view with response form, comments, journey timeline
- Response list visible to post creator

### Journey System
- New `post_journeys` + `journey_updates` tables
- Stages: draft → active → in_progress → completed → archived
- `JourneyTimeline` component with vertical timeline + notes
- "Start Journey" button on My Posts dashboard
- New "My Journeys" dashboard page (`/dashboard/my-journeys`)

### Notifications
- New `notifications` table
- `NotificationBell` component with unread count + dropdown
- Triggered on new response and journey stage change
- Polls every 30 seconds

### Admin Dashboard
- New `/admin/responses` page with full response table
- "Responses" added to admin navigation
- Full data visibility (no email masking for admins)
- Bulk confirm/cancel + CSV export

### Other Changes
- `PostTypeConfig` extended with `ResponseConfig` interface
- "Enable Responses" toggle in `CreatePost` form
- "My Journeys" added to dashboard sidebar menu
- Response count + journey badge in `MyPostsContent`

## Database Changes

New tables: `post_responses`, `post_journeys`, `journey_updates`, `notifications`
New columns on `posts`: `responses_enabled`, `responses_count`, `is_journey`

**Action required:** Run `pnpm db:push` (test) and `pnpm db:push:prod` (production). Apply RLS policies in Supabase SQL editor.

## Files Changed

### Created (~22 files)
- `packages/community/src/actions/response-actions.ts`
- `packages/community/src/actions/journey-actions.ts`
- `packages/community/src/hooks/use-post-detail.ts`
- `packages/community/src/hooks/use-post-responses.ts`
- `packages/community/src/hooks/use-notifications.ts`
- `packages/community/src/hooks/use-journeys.ts`
- `packages/community/src/components/PostDetail.tsx`
- `packages/community/src/components/ResponseFormDialog.tsx`
- `packages/community/src/components/ResponsesList.tsx`
- `packages/community/src/components/NotificationBell.tsx`
- `packages/community/src/components/JourneyTimeline.tsx`
- `apps/sasarjan/src/app/community/[postId]/page.tsx`
- `apps/sasarjan/src/app/dashboard/my-journeys/page.tsx`
- `apps/sasarjan/src/app/dashboard/my-journeys/MyJourneysWrapper.tsx`
- `apps/sasarjan/src/app/admin/responses/page.tsx`
- `apps/sasarjan/src/app/admin/responses/AdminResponsesWrapper.tsx`
- `apps/sasarjan/src/components/dashboard/MyJourneysContent.tsx`
- `apps/sasarjan/src/components/admin/AdminResponsesTable.tsx`

### Modified
- `packages/db/src/schema.ts` — 4 new tables, 3 new columns, Zod schemas + types
- `packages/community/src/lib/post-types.ts` — ResponseConfig on PostTypeConfig
- `packages/community/src/components/PostCard.tsx` — response count, detail link
- `packages/community/src/components/CreatePost.tsx` — responses toggle
- `packages/community/src/index.ts` — new exports
- `packages/community/src/server.ts` — new exports
- `packages/ui/src/use-dashboard-menu.ts` — My Journeys menu item
- `apps/sasarjan/src/components/dashboard/MyPostsContent.tsx` — journey button + response count
- `apps/sasarjan/src/components/admin/AdminShell.tsx` — Responses nav item
