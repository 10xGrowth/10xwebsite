---
title: "SevaPremi"
section: "Apps"
order: 2
---

# SevaPremi

Impact-driven collective action platform for social change.

**Location:** `apps/sevapremi/`
**Domain:** sevapremi.com | **Port:** 3002 | **Slug:** `sevapremi`

## Features

| Feature | Status | Config |
|---------|--------|--------|
| Changemakers | Enabled | Interviews with Past/Present/Future/AMA sections, invite flow |
| Circles | Enabled | Categories: environment, education, health, sanitation, womens_empowerment, rural_development |
| Community | Enabled | Post types: story, idea, event, problem, solution, circle_update, learning |
| Chat | Disabled | — |
| Stories | Disabled | — |

## Navigation

Home, Changemakers (/changemakers), Circles (/circles), Community (/community), About (#about)

## Pages & Routes

### Landing Page (10 sections)
- `Hero` — "Action Begins in a Circle" with dual CTAs
- `BrandStory` — Platform narrative
- `Ecosystem` — Impact flow visualization
- `WhatIsCircle` — Circle concept explainer
- `HowItWorks` — 3-step: Describe -> Form Circle -> Act & Track
- `ForWho` — Target audience segments
- `About` — SevaPremi mission + 6 category cards
- `FeaturedCircles` — Shows 4 active circles from useCircles hook
- `Testimonials` — Social proof
- `CTA` — Orange gradient signup/browse CTAs

### Changemakers
- `/changemakers` — Public feed of all published interviews (sorted featured-first)
- `/changemakers/[handle]` — Public interview page (header + timeline nav + sections + AMA)

### Circles
- `/circles` — Browse circles with filters
- `/circles/create` — Create circle with AI draft support
- `/circles/[id]` — Circle detail page

### Features
- `/community` — Community activity feed

### Dashboard
- `/dashboard` — Main dashboard with circle-focused stats
- `/dashboard/settings`, `/dashboard/billing`
- `/dashboard/my-posts`, `/dashboard/my-circles`
- `/dashboard/my-interview` — Changemaker interview editor (OnboardingWizard on first visit)
- `/dashboard/my-interview/invites` — Invite management (list + InviteModal)

### Invite Acceptance
- `/invite/[token]` — Accept invite (login-gate → creates draft interview)

### Auth
- `/login`, `/signup`, `/forgot-password`, `/reset-password`
- `/profile`, `/myprofile`

## API Routes (5)

| Method | Route | Purpose |
|--------|-------|---------|
| POST | `/api/chat` | Chat endpoint (chat feature disabled in config, but route exists) |
| GET | `/api/chat/history` | Chat conversation history |
| POST | `/api/circles/ai-draft` | AI-generated circle draft (structured JSON) |
| POST | `/api/interviews/invites/send` | Send invite email via Resend |

## Implementation Status

**Circles Phase 1: COMPLETE** (build passes, schema pushed to both DBs)
- App scaffold, circle schema, @platform/circles package, seed data, all routes, landing page, AI co-creator
- Pending: `pnpm db:seed`, manual testing

**Changemakers Phase 1: COMPLETE** (build passes)
- @platform/interviews package, 12 new DB tables, all routes (public/dashboard/invite), email API
- Pending: create `changemaker-media` Supabase bucket, apply RLS policies

**Schema Phase 2: COMPLETE** (2026-04-19 — both DBs updated)
New tables: `categories` (tree), `locations` (tree), `circle_categories`, `circle_locations`, `post_categories`, `post_locations`, `tags`, `post_tags`, `circle_tags`, `impact_metrics`, `milestone_proofs`, `follows`
New columns: `posts.circle_id`, `posts.relationship_type`, `circles.primary_category_id`, `circles.primary_location_id`
Next: seed taxonomy data (India states/districts, 6 root categories), wire hooks to new tables

**Phase 2 features: NOT STARTED**
- Razorpay payment integration for donations
- Points/gamification triggers (award on circle_created, joined, milestone_completed, donation_made)
- Location-based filtering UI (state/city dropdowns backed by `locations` table)
- Category filtering UI backed by `categories` table
- Problem↔Solution linking UI (uses `posts.parent_post_id` + `relationship_type`)
- Circle-scoped activity feed (uses `posts.circle_id`)
- Tags UX (post/circle tagging backed by `post_tags`/`circle_tags`)
- Impact metric logging per circle/milestone
- Milestone proof uploads

**Changemakers Phase 2 (deferred):**
- Transcription for uploaded audio/video (schema column `transcript_text` reserved)
- AI summaries (`summary` column reserved)
- Network graph of changemakers

**Phase 3+: FUTURE**
- Translation (next-intl + LLM)
- Voice input (Web Speech API)
- AI execution coach
- Advanced gamification (levels, badges, leaderboard)
- Full-text search with tsvector indexes (apply via Supabase SQL editor)

## Brand

- Primary: Orange (#E85D26)
- Secondary: Deep teal (#0D7377)
- Font: Poppins (headings) + Inter (body)
