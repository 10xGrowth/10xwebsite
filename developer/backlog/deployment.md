---
title: "Deployment Backlog"
updated: "2026-03-27"
---

# Deployment Backlog

## High Priority

### SevaPremi Vercel Project Setup
- **Priority:** high
- **Status:** not-started
- **Description:** Create Vercel project for sevapremi, configure env vars, add GitHub Actions workflow.
- **Scope:** Vercel dashboard, `.github/workflows/`, fork repo secrets

### SevaPremi Database Push & Seed
- **Priority:** high
- **Status:** not-started
- **Description:** Run `pnpm db:push` and `pnpm db:seed` to create SevaPremi tables and demo data in test DB. Then same for production.
- **Scope:** `packages/db/src/schema.ts`, `packages/db/src/seed.ts`

## Medium Priority

### CI/CD: PR Preview Deploys
- **Priority:** medium
- **Status:** not-started
- **Description:** Add GitHub Actions to deploy preview URLs for each PR. Useful for reviewing changes before merge.
- **Scope:** `.github/workflows/`

### Monitoring & Error Tracking
- **Priority:** medium
- **Status:** not-started
- **Description:** Add Sentry or similar error tracking to production apps.
- **Scope:** All apps' `layout.tsx`, `next.config.ts`

### Performance Budgets
- **Priority:** medium
- **Status:** not-started
- **Description:** Set up Lighthouse CI or similar to track performance metrics.
- **Scope:** `.github/workflows/`, `lighthouserc.js`

## Low Priority

### CDN & Image Optimization
- **Priority:** low
- **Status:** not-started
- **Description:** Optimize image delivery. Consider using Next.js Image component consistently + Supabase CDN.
- **Scope:** All apps' components that render images

### SevaPremi Production Env Vars
- **Priority:** low
- **Status:** not-started
- **Description:** Copy `.env.local` vars to `.env.production` for sevapremi app.
- **Scope:** `apps/sevapremi/.env.production`
