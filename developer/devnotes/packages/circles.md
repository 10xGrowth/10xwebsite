---
title: "@platform/circles"
section: "Packages"
order: 5
---

# @platform/circles

Collective action groups with milestones, memberships, and fundraising. Currently used by SevaPremi.

**Location:** `packages/circles/src/`
**Import:** `@platform/circles` (client), `@platform/circles/server` (actions)

## Categories (6)

| Category | Icon | Color |
|----------|------|-------|
| environment | Leaf | green |
| education | BookOpen | blue |
| health | Heart | red |
| sanitation | Droplets | cyan |
| womens_empowerment | Users | purple |
| rural_development | Home | amber |

## Components (7)

| Component | Purpose |
|-----------|---------|
| `CirclesPageRoot` | Page wrapper for circles feature |
| `CircleFeed` | Grid with location search + category filter pills |
| `CircleCard` | Preview card (category badge, progress bars, member count) |
| `CircleDetail` | Full view with milestones, members sidebar, fund sidebar |
| `CreateCircle` | Form with AI draft section + category picker, milestones, location |
| `MilestoneTracker` | Timeline with status icons (completed/in_progress/pending) |
| `JoinCircleButton` | Auth-aware join action (login prompt if not authenticated) |

## Hooks (3)

| Hook | Purpose |
|------|---------|
| `useCircles(filter)` | Fetch circles by category/location/status with member/milestone/fund data |
| `useCircleDetail()` | Full circle detail with nested members, milestones, fund |
| `useMyCircles()` | User's circles with role info |

## Server Actions (3 files)

| File | Actions |
|------|---------|
| `circle-actions.ts` | createCircleAction (auto-adds creator as member), updateCircleAction, deleteCircleAction |
| `membership-actions.ts` | joinCircleAction (checks existing), leaveCircleAction, updateMemberRoleAction |
| `milestone-actions.ts` | createMilestoneAction, updateMilestoneAction, deleteMilestoneAction |

## Architecture Notes

- Circles are **NOT posts** — they have their own tables (circles, circle_memberships, circle_milestones, circle_funds)
- Circle *activity* reuses the posts table via the `circle_update` post type — now properly linked via `posts.circleId` FK
- Fund amounts stored in **paise** (smallest currency unit, 1 INR = 100 paise) to avoid float issues
- Member roles: `creator`, `admin`, `member`
- Circle statuses: `draft`, `active`, `completed`, `archived`
- Categories hardcoded in `lib/categories.ts` for UI; the DB now has a normalised `categories` table — hooks not yet wired to it
- New schema tables available (not yet wired into package): `circleCategories`, `circleLocations`, `circleTags`, `impactMetrics`, `milestoneProofs`
