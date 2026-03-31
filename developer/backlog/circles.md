---
title: "Circles Backlog"
updated: "2026-03-27"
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
- **Description:** Add state/city dropdowns to circle browse page. Schema has location, state, city fields.
- **Scope:** `packages/circles/src/components/CircleFeed.tsx`, `packages/circles/src/hooks/use-circles.ts`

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
- **Description:** Extend `usePosts` to accept optional circleId filter for showing circle_update posts within a circle detail page.
- **Scope:** `packages/community/src/hooks/use-posts.ts`

## Low Priority

### Photo Proof for Updates
- **Priority:** low
- **Status:** not-started
- **Description:** Allow circle update posts to include photo evidence (Supabase storage uploads).
- **Scope:** `packages/community/`, Supabase storage bucket
