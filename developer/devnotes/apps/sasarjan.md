---
title: "SaSarjan"
section: "Apps"
order: 1
---

# SaSarjan

Ecosystem for entrepreneurs, changemakers, and collective prosperity initiatives.

**Location:** `apps/sasarjan/`
**Domain:** sasarjan.com | **Port:** 3001 | **Slug:** `sasarjan`

## Features

| Feature | Status | Config |
|---------|--------|--------|
| Community | Enabled | Post types: story, idea, knowledge, internship, fellowship, problem, solution, learning |
| Chat | Enabled | "SaSarjan Guide" |
| Stories | Disabled | — |
| Circles | Disabled | — |

## Navigation

Home, Community, About (#what-is-sasarjan), Areas (#areas), Ecosystem (#ecosystem), Connect (/contact), Directories dropdown (Jobs, Internships, Fellowships, Problems, Solutions)

## Pages & Routes

### Marketing
- `/` — Home (landing page)
- `/contact` — Contact page
- `/how-it-works` — Process explanation

### Initiatives
- `/initiatives/accident-free-auroville` — Full page
- `/initiatives/child-friendly-village` — Full page
- `/initiatives/collective-path-of-humanity` — Full page with book checkout
- `/initiatives/[slug]` — Generic page for remaining initiatives (coming soon)

### Features
- `/community` — Community feed
- `/community/[postId]` — Post detail with responses, comments, journey timeline
- `/chat` — SaSarjan Guide AI chat
- `/jobs`, `/problems`, `/solutions`, `/internships`, `/fellowships` — Directory pages

### Dashboard
- `/dashboard` — Main dashboard
- `/dashboard/settings`, `/dashboard/billing`
- `/dashboard/my-posts`, `/dashboard/bookmarks`
- `/dashboard/my-journeys` — Journey lifecycle tracker
- `/dashboard/activity` — My activity (posts, comments, likes)

### Admin
- `/admin` — Admin panel
- `/admin/users` — User management
- `/admin/dashboard` — Admin stats
- `/admin/responses` — All post responses with status management and CSV export

### Auth
- `/login`, `/signup`, `/forgot-password`, `/reset-password`
- `/profile`, `/myprofile`

## API Routes (8+)

| Method | Route | Purpose |
|--------|-------|---------|
| POST | `/api/chat` | LLM chat (SaSarjan Guide) |
| GET | `/api/chat/history` | Chat conversation history |
| POST | `/api/contact` | Contact form submission |
| POST | `/api/book-interest` | Book interest registration |
| POST | `/api/admin/check` | Admin auth verification |
| POST | `/api/admin/stats` | Admin statistics |
| GET/POST | `/api/admin/users` | List/create users |
| GET/POST/PATCH | `/api/admin/users/[id]` | Individual user management |

## Key Components

- `Navbar.tsx` — Main navigation
- `Footer.tsx` — Footer
- `Initiatives.tsx` — Initiative card display
- `BookInterestForm.tsx` — Book interest form
- `sections/` — admin, auroville, child-friendly-village sections

## Notable

- Has **admin panel** with user management (superadmin bootstrap)
- The `book_interest` table exists in Supabase but is NOT in the Drizzle schema (backlog item)
- 3 of 8 initiative pages are fully built; remaining 5 show "Coming Soon"
