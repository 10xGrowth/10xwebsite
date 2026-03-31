---
title: "DevTools"
section: "Apps"
order: 3
---

# DevTools

Internal developer portal for documentation, bug tracking, schema browsing, and project health.

**Location:** `apps/devtools/`
**Port:** 3003 | **Package name:** `devtools-website`

## Purpose

DevTools is a local-only Next.js app that reads the `developer/` directory and repo source files to provide a single dashboard for the team. It is not deployed to Vercel — each developer runs it locally via `pnpm dev`.

## Pages & Routes

### Dashboard (`/`)
- Stat cards: Dev Notes, Backlog Items, Open Bugs, Apps, Packages
- **Doc Freshness alert** — amber warning when docs are stale or missing, green when all up to date
- Quick actions: New Dev Note, New Backlog, Report Bug, Schema Browser, App Configs, Doc Freshness, Commands
- Recent activity feed (sorted by file modification time)

### Documentation (`/devnotes/...`)
- `/devnotes/new` — Create new devnote with markdown editor
- `/devnotes/edit/[...slug]` — Edit existing devnote
- `/devnotes/[...slug]` — View devnote with rendered markdown
- Files stored in `developer/devnotes/` with YAML frontmatter (title, section, order)

### Backlog (`/backlog/...`)
- `/backlog/new` — Create backlog item
- `/backlog/edit/[slug]` — Edit backlog item
- `/backlog/[slug]` — View backlog item
- Files stored in `developer/backlog/` with frontmatter (title, updated)

### Bug Tracker (`/bugs/...`)
- `/bugs` — Bug list with severity/status/app filters
- `/bugs/new` — Report new bug
- `/bugs/edit/[slug]` — Edit bug report
- `/bugs/[slug]` — View bug details
- Files stored in `developer/bugs/` with frontmatter (title, severity, status, app, reporter, created)
- Severity: critical, high, medium, low
- Status: open, in-progress, resolved, closed

### Doc Freshness (`/freshness`)
- Health score percentage with progress bar
- Summary cards: fresh, stale, missing doc counts
- Full table grouped by category (schema, packages, apps, config)
- Compares git commit timestamps of source files vs their devnotes
- Auto-discovers new packages and apps
- Links to view or create missing docs

### Schema Browser (`/schema`)
- Parses `packages/db/src/schema.ts` live using regex
- Displays all Drizzle `pgTable` definitions with columns
- Shows: name, type, nullability, defaults, primary keys, foreign key references
- Foreign key links navigate between tables

### App Configs (`/apps`)
- Auto-reads `src/config.ts` from every app
- Feature matrix comparison table across all apps
- Shows: slug, name, domain, enabled features, nav links

### Commands (`/commands`)
- Categorized reference of common CLI commands
- Copy-to-clipboard on each command
- Categories: Development, Database, Build, Git & Deploy, Environment

## Architecture

### File-based storage
All content is markdown files with YAML frontmatter in `developer/`. No database required. The devtools app reads/writes files directly via Node.js `fs`.

### Key libraries
- `lib/markdown.ts` — CRUD for devnotes, backlog, bugs; search; stats; recent files
- `lib/freshness.ts` — Source-to-doc mapping, git timestamp comparison, staleness detection
- `lib/schema-parser.ts` — Regex-based Drizzle schema parser
- `lib/config-reader.ts` — App config.ts parser
- `lib/commands.ts` — Command registry
- `lib/types.ts` — TypeScript interfaces

### Components
- `DocSidebar.tsx` — Main navigation with collapsible sections
- `SearchInput.tsx` — Global search with dropdown results
- `MarkdownEditor.tsx` — Rich markdown editor with 16 formatting actions, preview mode, keyboard shortcuts
- `BugFilters.tsx` — Filter controls for bug list
- `DocActions.tsx` — Edit/Delete buttons
- `CopyButton.tsx` — Copy-to-clipboard utility

## Documentation Freshness System

DevTools includes a four-layer system to keep documentation current:

| Layer | Trigger | Audience |
|-------|---------|----------|
| Claude hook (`.claude/hooks/doc-reminder.js`) | PostToolUse when Edit/Write touches key files | Claude Code sessions |
| Git pre-commit hook (`developer/hooks/check-docs.sh`) | `git commit` with schema/package changes | All developers |
| DevTools dashboard + `/freshness` page | Opening devtools | Team leads, reviewers |
| `/update-docs` slash command + DevTools "Analyze" buttons | On demand | Claude Code users / DevTools users |

### How freshness works
1. `lib/freshness.ts` defines mappings: source file/dir → corresponding devnote
2. New packages and apps are auto-discovered (no manual config needed)
3. Git commit timestamps are compared — if source is newer than doc, it's **stale**
4. Dashboard shows an alert banner; `/freshness` shows the full audit
5. `/update-docs` runs generator scripts and Claude reads source to auto-update stale docs

### Doc Generator Scripts (`scripts/doc-generators/`)
| Script | Input | Output |
|--------|-------|--------|
| `schema-doc.mjs` | `packages/db/src/schema.ts` | Tables, enums, Zod schemas, types (JSON) |
| `package-doc.mjs <name>` | Package `src/` directory | Components, hooks, actions, exports (JSON) |
| `release-doc.mjs` | `git log main..pre-main` | Commits, diff stats, contributors (JSON) |
| `backlog-doc.mjs <area>` | Backlog file + git log | Items, recent commits, completion suggestions (JSON) |

See [Doc Freshness Guide](../guides/doc-freshness.md) for team setup instructions.

## API Routes (7)

| Method | Route | Purpose |
|--------|-------|---------|
| GET/POST/PUT/DELETE | `/api/devnotes` | Devnote CRUD |
| GET/POST/PUT/DELETE | `/api/backlog` | Backlog CRUD |
| GET/POST/PUT/DELETE | `/api/bugs` | Bug CRUD |
| GET | `/api/search` | Full-text search across devnotes + backlog |
| POST | `/api/releases/generate` | Generate release draft from git log |
| POST | `/api/docs/update` | Run freshness check + generators for stale docs |
| POST | `/api/docs/apply` | Write updated doc content to files |

## Not Deployed

DevTools reads local filesystem paths and runs `git log` commands. It is designed for local development only and should not be deployed to Vercel. Each developer runs `pnpm turbo run dev --filter=devtools-website` or `pnpm dev` (starts all apps).
