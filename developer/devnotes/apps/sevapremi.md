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
| Circles | Enabled | Categories: environment, education, health, sanitation, womens_empowerment, rural_development |
| Community | Enabled | Post types: story, idea, event, problem, solution, circle_update, learning |
| Chat | Disabled | — |
| Stories | Disabled | — |

## Navigation

Home, Circles (/circles), Community (/community), About (#about)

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

### Auth
- `/login`, `/signup`, `/forgot-password`, `/reset-password`
- `/profile`, `/myprofile`

## API Routes (3)

| Method | Route | Purpose |
|--------|-------|---------|
| POST | `/api/chat` | Chat endpoint (chat feature disabled in config, but route exists) |
| GET | `/api/chat/history` | Chat conversation history |
| POST | `/api/circles/ai-draft` | AI-generated circle draft (structured JSON) |

## Implementation Status

**Phase 1: COMPLETE** (build passes)
- App scaffold, circle schema, @platform/circles package, seed data, all routes, landing page, AI co-creator
- Pending: `pnpm db:push` + `pnpm db:seed`, manual testing

**Phase 2: NOT STARTED**
- Razorpay payment integration for donations
- Simple points/gamification system
- Location-based filtering (state/city dropdowns)

**Phase 3+: FUTURE**
- Translation (next-intl + LLM)
- Voice input (Web Speech API)
- Photo proof uploads
- AI execution coach
- Advanced gamification (levels, badges, leaderboard)

## Brand

- Primary: Orange (#E85D26)
- Secondary: Deep teal (#0D7377)
- Font: Poppins (headings) + Inter (body)
