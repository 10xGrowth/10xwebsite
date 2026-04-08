---
title: "10xGrowth"
section: "Apps"
order: 0
---

# 10xGrowth

B2B growth consulting platform.

**Location:** `apps/10xgrowth/`
**Domain:** 10xgrowth.com | **Port:** 3000 | **Slug:** `10xgrowth`

## Features

| Feature | Status | Config |
|---------|--------|--------|
| Community | Enabled | Post types: story, idea, knowledge, job, problem, solution, investment |
| Chat | Enabled | "10xGrowth AI Advisor" |
| Stories | Disabled | — |
| Circles | Disabled | — |

## Navigation

Home, Services (#services), Process (#process), Why Us (#why-us), Team (#team), About Us (/about), Community (/community), Directories dropdown (Jobs, Problems, Solutions)

## Pages & Routes

### Marketing
- `/` — Home (HeroSection, ServicesSection, ProcessSection, TrustedBySection, TeamSection, WhyUsSection, ContactSection)
- `/about` — About page
- `/Our-vision` — Vision page

### Services (7)
- `/services/growth-studio`
- `/services/performance-marketing`
- `/services/growth-operating-system`
- `/services/instagram-brand-story`
- `/services/whatsapp-growth-engine`
- `/services/zoho-business-operating-system`
- `/services/continuous-innovation-framework`

### Verticals
- `/vertical/Higher-Education` — Higher education growth solutions

### Team Pages
- `/Happy-Ajay`, `/ajay-offerings`, `/Happy-Ajay-Growth-Systems`
- `/David-Wittenberg`, `/david-offerings`, `/David-Innovation-Strategy-Leadership`, `/David-Workshop`
- `/Karan-Grover`, `/karan-offerings`, `/Karan-Zoho-Whatsapp`

### Features
- `/community` — Community feed
- `/community/[id]` — Post detail with responses and comments
- `/chat` — AI Advisor chat
- `/jobs`, `/problems`, `/solutions` — Directory pages

### Dashboard
- `/dashboard` — Main dashboard
- `/dashboard/settings` — User settings
- `/dashboard/billing` — Billing and subscription management
- `/dashboard/activity` — My activity (posts, comments, likes)
- `/dashboard/bookmarks` — Bookmarked posts
- `/dashboard/my-posts` — User's own posts

### Auth
- `/login`, `/signup`, `/forgot-password`, `/reset-password`
- `/profile`, `/myprofile`

## API Routes (7)

| Method | Route | Purpose |
|--------|-------|---------|
| POST | `/api/chat` | LLM chat (10xGrowth AI Advisor) |
| GET | `/api/chat/history` | Chat conversation history |
| POST | `/api/contact` | Contact form submission |
| POST | `/api/newsletter` | Newsletter signup |
| GET/POST | `/api/billing/action` | Billing action handling |
| POST | `/api/billing/refill` | Credits refill |
| POST | `/api/billing/upgrade` | Plan upgrade |

## Key Components

- `Navigation.tsx` — Top nav with feature-aware links
- `Footer.tsx` — Minimal footer
- `ServiceCard.tsx` — Service display card
- `sections/` — HeroSection, ProcessSection, ServicesSection, TrustedBySection, TeamSection, WhyUsSection, ContactSection

## Hooks

- `use-contact.ts` — Contact form submission (POST to /api/contact)
- `use-newsletter.ts` — Newsletter signup (POST to /api/newsletter)

## Views

23 view files under `src/views/` — marketing pages, service pages, team member pages, vertical pages, dashboard pages.
