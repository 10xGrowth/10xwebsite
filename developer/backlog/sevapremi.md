---
title: "SevaPremi Backlog"
updated: "2026-03-27"
---

# SevaPremi Backlog

## High Priority (Phase 1 Remaining)

### Run Database Push & Seed
- **Priority:** high
- **Status:** not-started
- **Description:** Run `pnpm db:push` to create circle tables in test DB, then `pnpm db:seed` to populate demo data.
- **Scope:** CLI commands, `packages/db/src/schema.ts`, `packages/db/src/seed.ts`

### Manual Testing
- **Priority:** high
- **Status:** not-started
- **Description:** Test: browse circles, view circle detail, join circle, create circle with AI draft, community feed.
- **Scope:** All sevapremi routes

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
