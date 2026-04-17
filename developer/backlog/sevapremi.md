---
title: "SevaPremi Backlog"
updated: "2026-04-17"
---

# SevaPremi Backlog

## High Priority (Phase 1 Remaining)

### Run Database Push & Seed (Circles + Interviews)
- **Priority:** high
- **Status:** not-started
- **Description:** Run `pnpm db:push` + `pnpm db:push:prod` to create all new tables (circles + 12 interview tables), then `pnpm db:seed` for demo data (circles, interview tags, demo featured interview).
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
- **Description:** State/city dropdowns on browse page. Schema already has location, state, city fields.
- **Scope:** `packages/circles/src/components/CircleFeed.tsx`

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
