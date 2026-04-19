---
title: "SevaPremi Backlog"
updated: "2026-04-19"
---

# SevaPremi Backlog

## High Priority (Phase 1 Remaining)

### Run Database Push & Seed (Circles + Interviews)
- **Priority:** high
- **Status:** completed (2026-04-19)
- **Description:** Run `pnpm db:push` + `pnpm db:push:prod` to create all new tables (circles + 12 interview tables + 12 taxonomy tables), then `pnpm db:seed` for demo data.
- **Scope:** CLI commands, `packages/db/src/schema.ts`, `packages/db/src/seed.ts`

### Create Supabase Storage Bucket
- **Priority:** high
- **Status:** not-started
- **Description:** Create `changemaker-media` bucket in Supabase (public read, authenticated write) for interview media uploads. Required before testing MediaUploader.
- **Scope:** Supabase dashboard → Storage → New bucket

### Apply RLS Policies for Interview Tables
- **Priority:** high
- **Status:** not-started
- **Description:** Apply Row Level Security policies for all 12 interview tables in both test and production Supabase projects. SQL provided in session history — public SELECT where `visibility='public'`, INSERT/UPDATE gated to owner, `is_featured` requires `is_admin=true`.
- **Scope:** Supabase SQL editor (test and live)

### Manual Testing (Circles)
- **Priority:** high
- **Status:** not-started
- **Description:** Test: browse circles, view circle detail, join circle, create circle with AI draft, community feed.
- **Scope:** All circle sevapremi routes

### Manual Testing (Changemaker Interviews)
- **Priority:** high
- **Status:** not-started
- **Description:** Test: signup → dashboard → My Interview → OnboardingWizard creates handle → editor. Add entries to Past/Present/Future. Upload image, paste YouTube embed, add link. Publish → incognito → /changemakers/[handle] renders. Feed at /changemakers. AMA question + Realtime. Send invite → accept invite token → pre-seeded editor.
- **Scope:** All interview sevapremi routes

## High Priority (Phase 2)

### Razorpay Donations
- **Priority:** high
- **Status:** not-started
- **Description:** Create-order, verify, webhook API routes for circle fund donations via Razorpay.
- **Scope:** `apps/sevapremi/src/app/api/payments/`

### Simple Points System
- **Priority:** high
- **Status:** not-started
- **Description:** Award points: circle_created (+50), circle_joined (+10), update_posted (+5), milestone_completed (+20), donation_made (+points based on amount).
- **Scope:** `packages/circles/src/actions/`, `packages/db/src/schema.ts`

### Location Filtering
- **Priority:** high
- **Status:** not-started
- **Description:** State/city dropdowns on browse page backed by the new `locations` table. Seed India states + districts. Wire `useCircles` hook to filter by `circle_locations.location_id`.
- **Scope:** `packages/circles/src/components/CircleFeed.tsx`, `packages/circles/src/hooks/use-circles.ts`, `packages/db/src/seed.ts`

### Seed Taxonomy Data
- **Priority:** high
- **Status:** not-started
- **Description:** Populate `categories` table (6 root categories + sub-categories) and `locations` table (India → 28 states → key districts/cities). Required before location/category filtering works.
- **Scope:** `packages/db/src/seed.ts`

### Wire Taxonomy to Circles & Posts UI
- **Priority:** medium
- **Status:** not-started
- **Description:** Replace hardcoded category enum on circle create/browse with `categories` table data. Add multi-select tags to CreateCircle and CreatePost. Add location picker backed by `locations` table.
- **Scope:** `packages/circles/src/components/CreateCircle.tsx`, `packages/community/src/components/CreatePost.tsx`

### Impact Metrics UI
- **Priority:** medium
- **Status:** not-started
- **Description:** Allow circle admins to log impact metrics (beneficiaries, volunteer hours, etc.) and attach milestone proofs. Show summary on CircleDetail.
- **Scope:** `packages/circles/src/components/`, new `impactMetrics` and `milestoneProofs` tables now in schema

### Problem↔Solution Linking UI
- **Priority:** medium
- **Status:** not-started
- **Description:** When creating a `solution` post, allow linking to a `problem` post via `parent_post_id` + `relationship_type=solves`. Show linked solutions under a problem post.
- **Scope:** `packages/community/src/components/CreatePost.tsx`, `packages/community/src/components/PostDetail.tsx`

### Follow System UI
- **Priority:** medium
- **Status:** not-started
- **Description:** Follow users, circles, categories, and locations. Use `follows` table. Power personalized feed ordering.
- **Scope:** New hook `use-follows.ts`, `packages/circles/src/components/`, notification integration

## Medium Priority

### Google Analytics
- **Priority:** medium
- **Status:** not-started
- **Description:** Add GA4 tracking to SevaPremi pages.
- **Scope:** `apps/sevapremi/src/app/layout.tsx`

### SEO Optimization
- **Priority:** medium
- **Status:** not-started
- **Description:** Add proper meta tags, OG images, structured data for circles.
- **Scope:** `apps/sevapremi/src/app/` (metadata exports)

### PWA Support
- **Priority:** medium
- **Status:** not-started
- **Description:** Add service worker and manifest for offline access and home screen install.
- **Scope:** `apps/sevapremi/public/`, `next.config.ts`

## Low Priority (Phase 3+)

### Translation (next-intl + LLM)
- **Priority:** low
- **Status:** not-started
- **Description:** Multi-language support with next-intl. LLM-powered translate button for user content.
- **Scope:** Full app internationalization

### Voice Input
- **Priority:** low
- **Status:** not-started
- **Description:** Web Speech API for voice-to-text input in circle creation and posts.
- **Scope:** `packages/circles/src/components/CreateCircle.tsx`

### AI Execution Coach
- **Priority:** low
- **Status:** not-started
- **Description:** Cron-triggered LLM analysis of circle progress. Suggests next actions to circle creators.
- **Scope:** New API route, cron job setup

### Advanced Gamification
- **Priority:** low
- **Status:** not-started
- **Description:** Levels, badges, leaderboard based on user_points.
- **Scope:** New components, `packages/db/src/schema.ts`
