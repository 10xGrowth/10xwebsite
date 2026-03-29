---
title: "SaSarjan Backlog"
updated: "2026-03-29"
---

# SaSarjan Backlog

## High Priority

### Integrate Real Payments (Razorpay) for Book Sales
- **Priority:** high
- **Status:** not-started
- **Description:** "Collective Path of Humanity" checkout uses a simulated 2.5s delay instead of real Razorpay payment. Razorpay is in package.json but unused.
- **Scope:** `apps/sasarjan/src/app/initiatives/collective-path-of-humanity/CheckoutFlow.tsx`

### Build Remaining Initiative Pages
- **Priority:** high
- **Status:** not-started
- **Description:** Only 2 of 8 initiatives have dedicated pages (collective-path-of-humanity, accident-free-auroville). The other 6 show "Coming Soon". Need: NanhaSitara, TalentExcel, Incubator, etc.
- **Scope:** `apps/sasarjan/src/app/initiatives/`, new view components

## Medium Priority

### Admin Dashboard Enhancements
- **Priority:** medium
- **Status:** not-started
- **Description:** Add more stats, charts, and user activity insights to admin dashboard.
- **Scope:** `apps/sasarjan/src/app/admin/dashboard/`

### Fix Drizzle Import Error in Admin Routes
- **Priority:** medium
- **Status:** not-started
- **Description:** Pre-existing drizzle-orm import error in admin routes causes sasarjan build to fail. Not caused by recent changes.
- **Scope:** `apps/sasarjan/src/app/api/admin/`

## Low Priority

### Initiative Content Management
- **Priority:** low
- **Status:** not-started
- **Description:** Move initiative data from hardcoded components to database for easier content updates.
- **Scope:** `packages/db/src/schema.ts`, `apps/sasarjan/src/app/initiatives/`
