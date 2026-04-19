---
title: "Circles Backlog"
updated: "2026-04-19"
---

# Circles Backlog

## High Priority

### Razorpay Payment Integration for Donations
- **Priority:** high
- **Status:** not-started
- **Description:** Connect circle fund donations to Razorpay. Schema has razorpayOrderId/PaymentId fields. Need create-order, verify, and webhook API routes.
- **Scope:** `apps/sevapremi/src/app/api/payments/`, `packages/circles/src/components/CircleDetail.tsx`

### Points/Gamification System
- **Priority:** high
- **Status:** not-started
- **Description:** Award points for: circle_created, circle_joined, update_posted, milestone_completed, donation_made. The `user_points` table exists but no logic writes to it.
- **Scope:** `packages/circles/src/actions/`, `packages/db/src/schema.ts` (user_points)

### Location-Based Filtering
- **Priority:** high
- **Status:** not-started
- **Description:** Add state/city dropdowns to circle browse page. Now backed by the normalised `locations` table (country→state→district→city). Requires seeding taxonomy data first.
- **Scope:** `packages/circles/src/components/CircleFeed.tsx`, `packages/circles/src/hooks/use-circles.ts`, `packages/db/src/seed.ts`

## Medium Priority

### Circle Analytics Dashboard
- **Priority:** medium
- **Status:** not-started
- **Description:** Show circle creators metrics: member growth, milestone progress, donation trends.
- **Scope:** `packages/circles/src/components/`, new dashboard component

### Circle Invitations
- **Priority:** medium
- **Status:** not-started
- **Description:** Allow circle members to invite others via link or email.
- **Scope:** `packages/circles/`, `packages/db/src/schema.ts`

### Circle Activity Feed (circleId filter)
- **Priority:** medium
- **Status:** not-started
- **Description:** Extend `usePosts` to accept optional circleId filter for showing circle_update posts within a circle detail page. Schema now has `posts.circle_id` FK column — just needs the query filter.
- **Scope:** `packages/community/src/hooks/use-posts.ts`

### Impact Metrics UI
- **Priority:** medium
- **Status:** not-started
- **Description:** Allow circle admins to log quantified outcomes (beneficiaries, volunteer hours, trees planted, etc.) via new `impact_metrics` table. Show summary card on CircleDetail.
- **Scope:** `packages/circles/src/components/CircleDetail.tsx`, new `impactMetrics` actions

### Milestone Proofs
- **Priority:** medium
- **Status:** not-started
- **Description:** Allow uploading photo/video/doc evidence per milestone using `milestone_proofs` table. Supabase storage for media.
- **Scope:** `packages/circles/src/components/MilestoneTracker.tsx`, new `milestoneProofs` actions

## Low Priority

### Photo Proof for Updates
- **Priority:** low
- **Status:** not-started
- **Description:** Allow circle update posts to include photo evidence (Supabase storage uploads). `milestone_proofs` table is available; needs UI + upload hooks.
- **Scope:** `packages/community/`, Supabase storage bucket
