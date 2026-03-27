---
title: "Community Backlog"
updated: "2026-03-27"
---

# Community Backlog

## High Priority

### Post Search & Full-Text Filtering
- **Priority:** high
- **Status:** not-started
- **Description:** Add search bar to community feed. Currently no way to search posts by keyword.
- **Scope:** `packages/community/src/hooks/use-posts.ts`, `packages/community/src/components/PostFeed.tsx`

### Notification System for Comments/Likes
- **Priority:** high
- **Status:** not-started
- **Description:** Notify users when someone comments on or likes their post. Could use Supabase Realtime or polling.
- **Scope:** New `packages/notifications/` or extend `packages/community/`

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

## Low Priority

### Post Analytics
- **Priority:** low
- **Status:** not-started
- **Description:** Show view counts and engagement metrics to post authors.
- **Scope:** `packages/db/src/schema.ts`, `packages/community/src/components/PostCard.tsx`
