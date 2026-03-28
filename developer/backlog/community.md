---
title: "Community Backlog"
updated: "2026-03-28"
---

# Community Backlog

## Completed

### Post Response System
- **Priority:** high
- **Status:** completed (2026-03-28)
- **Description:** Generic response/registration system for any post type. Configurable CTA labels per type (Register/Apply/Respond). Guest responses, duplicate prevention, rate limiting, CSV export.
- **Scope:** `packages/db/src/schema.ts`, `packages/community/src/actions/response-actions.ts`, `packages/community/src/components/ResponseFormDialog.tsx`, `packages/community/src/components/ResponsesList.tsx`

### Journey Tracking System
- **Priority:** high
- **Status:** completed (2026-03-28)
- **Description:** Convert any post into a tracked lifecycle with stages (draft → active → in_progress → completed → archived). Timeline view, dashboard page.
- **Scope:** `packages/community/src/actions/journey-actions.ts`, `packages/community/src/components/JourneyTimeline.tsx`, `apps/sasarjan/src/app/dashboard/my-journeys/`

### Post Detail Page
- **Priority:** high
- **Status:** completed (2026-03-28)
- **Description:** Full post view at `/community/[postId]` with response form, comments, journey timeline, and response list for creators.
- **Scope:** `packages/community/src/components/PostDetail.tsx`, `apps/sasarjan/src/app/community/[postId]/`

### Admin Responses Dashboard
- **Priority:** high
- **Status:** completed (2026-03-28)
- **Description:** Admin page showing all responses across posts with full data, status management, and CSV export.
- **Scope:** `apps/sasarjan/src/app/admin/responses/`, `apps/sasarjan/src/components/admin/AdminResponsesTable.tsx`

## High Priority

### Post Search & Full-Text Filtering
- **Priority:** high
- **Status:** not-started
- **Description:** Add search bar to community feed. Currently no way to search posts by keyword.
- **Scope:** `packages/community/src/hooks/use-posts.ts`, `packages/community/src/components/PostFeed.tsx`

### Notification System Extension
- **Priority:** high
- **Status:** in-progress
- **Description:** Notifications table exists. Extend to cover comments/likes (currently only responses and journey changes trigger notifications). Consider Supabase Realtime for live updates.
- **Scope:** `packages/community/src/hooks/use-notifications.ts`, `packages/community/src/actions/`

## Medium Priority

### Rich Text Editor
- **Priority:** medium
- **Status:** not-started
- **Description:** Replace plain textarea with a rich text editor (e.g., Tiptap) for post creation.
- **Scope:** `packages/community/src/components/CreatePost.tsx`

### Image Gallery in Posts
- **Priority:** medium
- **Status:** not-started
- **Description:** Support multiple images per post instead of just one imageUrl.
- **Scope:** `packages/db/src/schema.ts` (posts table), `packages/community/src/components/`

### Cross-App Post Sharing
- **Priority:** medium
- **Status:** not-started
- **Description:** Complete the cross-app sharing feature. The UI exists (ShareButton) but functionality is incomplete.
- **Scope:** `packages/community/src/components/ShareButton.tsx`, `packages/community/src/actions/share-actions.ts`

### Post Detail for 10xGrowth & SevaPremi
- **Priority:** medium
- **Status:** not-started
- **Description:** Add `/community/[postId]` route to 10xgrowth and sevapremi apps (currently only sasarjan has it).
- **Scope:** `apps/10xgrowth/src/app/community/[postId]/`, `apps/sevapremi/src/app/community/[postId]/`

## Low Priority

### Post Analytics
- **Priority:** low
- **Status:** not-started
- **Description:** Show view counts and engagement metrics to post authors.
- **Scope:** `packages/db/src/schema.ts`, `packages/community/src/components/PostCard.tsx`

### Email Notifications
- **Priority:** low
- **Status:** not-started
- **Description:** Send email when someone responds to a post. Requires email infrastructure (Resend).
- **Scope:** `packages/community/src/actions/response-actions.ts`
