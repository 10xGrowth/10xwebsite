---
title: "DevTools Backlog"
updated: "2026-03-29"
---

# DevTools Backlog

## High Priority

### Team Onboarding: Install Pre-commit Hook
- **Priority:** high
- **Status:** not-started
- **Description:** Each team member needs to run `cp developer/hooks/check-docs.sh .git/hooks/pre-commit && chmod +x .git/hooks/pre-commit`. Consider adding a setup script or `pnpm prepare` step.
- **Scope:** `package.json` (prepare script), `developer/hooks/`

### Freshness: Stale Badge in Sidebar
- **Priority:** high
- **Status:** not-started
- **Description:** Show a red/amber dot on the "Doc Freshness" sidebar link when stale docs exist, so it's visible from any page.
- **Scope:** `DocSidebar.tsx`, `lib/freshness.ts`

## Medium Priority

### Freshness: Email/Slack Notification
- **Priority:** medium
- **Status:** not-started
- **Description:** Weekly digest of stale docs sent to Slack or email. Could be a cron job or GitHub Action that runs `node` against the freshness checker.
- **Scope:** New script or GitHub Action

### Freshness: Per-file Granularity
- **Priority:** medium
- **Status:** not-started
- **Description:** Currently packages map the entire `src/` dir to one devnote. Could track individual files (e.g. `schema.ts` vs `seed.ts` vs `storage.ts`) for more precise staleness.
- **Scope:** `lib/freshness.ts`

### Bug Tracker: Auto-link to Git Blame
- **Priority:** medium
- **Status:** not-started
- **Description:** When viewing a bug, show which recent commits touched the files related to the bug's app.
- **Scope:** `apps/devtools/src/app/bugs/[slug]/page.tsx`

### Schema Browser: Diff View
- **Priority:** medium
- **Status:** not-started
- **Description:** Show what changed in schema.ts since a devnote was last updated. Would help writers know exactly what to document.
- **Scope:** `lib/schema-parser.ts`, `/schema` page

### Search: Include Bugs
- **Priority:** medium
- **Status:** not-started
- **Description:** Global search currently covers devnotes and backlog only. Add bugs to search results.
- **Scope:** `lib/markdown.ts` (searchAllFiles), `/api/search`

## Low Priority

### CHANGELOG Generation
- **Priority:** low
- **Status:** not-started
- **Description:** Auto-generate a changelog page from git commits, grouped by app/package. Would complement devnotes for tracking what changed when.
- **Scope:** New page + lib

### Devnote Templates
- **Priority:** low
- **Status:** not-started
- **Description:** Pre-fill new devnotes with a template based on section (package template has Exports/Hooks/Components headers, app template has Features/Routes/API headers).
- **Scope:** `/devnotes/new` page, `lib/markdown.ts`

### Dark Mode Toggle
- **Priority:** low
- **Status:** not-started
- **Description:** DevTools currently follows system theme. Add an explicit toggle.
- **Scope:** `layout.tsx`, `DocSidebar.tsx`
