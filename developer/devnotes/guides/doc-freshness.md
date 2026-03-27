---
title: "Keeping Docs Fresh"
section: "Guides"
order: 1
---

# Keeping Documentation Fresh

When multiple team members work across packages and apps, documentation goes stale fast. This guide explains the three-layer system that keeps devnotes current.

## The Problem

- Someone changes `schema.ts` but forgets to update the database devnote
- A new package is created but no documentation is written
- Docs look correct but describe behavior from weeks ago

## Three Layers of Protection

### Layer 1: Claude Code Hook (automatic)

**File:** `.claude/hooks/doc-reminder.js`

When Claude Code edits a file via the Edit or Write tool, the hook checks if it's a documentation-critical file and injects a reminder into the conversation:

| Source Changed | Reminder To Update |
|---|---|
| `packages/db/src/schema.ts` | `03-database.md` + `packages/db.md` |
| `packages/db/src/seed.ts` | `packages/db.md` |
| `apps/<app>/src/config.ts` | `apps/<app>.md` |
| `.env*` files | `01-environment-variables.md` |
| `turbo.json` / `vercel.json` | `02-deployment.md` |
| `packages/<pkg>/src/*` | `packages/<pkg>.md` |
| `apps/<app>/src/*` | `apps/<app>.md` |

This works automatically for anyone using Claude Code. No setup needed.

### Layer 2: Git Pre-commit Hook (opt-in per developer)

**File:** `developer/hooks/check-docs.sh`

When you run `git commit`, this hook checks if you staged documentation-critical files without also staging the corresponding devnote. It prints a warning like:

```
==========================================
  Documentation may need updating
==========================================
  - db changed, but developer/devnotes/packages/db.md was not updated
  - auth changed, but developer/devnotes/packages/auth.md was not updated

Docs to update: open devtools at http://localhost:3003/freshness
To skip this check: git commit --no-verify
==========================================
```

#### Installation

```bash
cp developer/hooks/check-docs.sh .git/hooks/pre-commit
chmod +x .git/hooks/pre-commit
```

By default this is a **warning only** — it won't block your commit. To make it a hard block, edit `.git/hooks/pre-commit` and change the final `exit 0` to `exit 1`.

#### Override

```bash
git commit --no-verify -m "hotfix: urgent production fix"
```

Use sparingly. The freshness page will still flag the stale doc.

### Layer 3: DevTools Dashboard + Freshness Page (visual)

**URL:** http://localhost:3003/freshness

The dashboard shows an alert banner whenever any docs are stale or missing. The `/freshness` page shows the full audit:

- **Health score** — percentage of docs that are up to date
- **Source → Doc mapping table** — grouped by category (schema, packages, apps, config)
- **Git timestamps** — last commit date for both source and doc
- **Status badges** — Fresh, Stale (with days count), Missing Doc
- **Quick links** — view or create the doc directly

New packages and apps are auto-discovered. No manual configuration needed.

## When to Update Docs

| You just... | Update this devnote |
|---|---|
| Added/removed a table or column | `03-database.md` + `packages/db.md` |
| Changed seed data | `packages/db.md` |
| Added/changed an API route | `apps/<app>.md` |
| Added a feature flag | `packages/config.md` + `apps/<app>.md` |
| Added a component to @platform/ui | `packages/ui.md` |
| Changed auth flow | `packages/auth.md` |
| Changed a community post type | `packages/community.md` |
| Added/modified environment vars | `01-environment-variables.md` |
| Changed Vercel/turbo config | `02-deployment.md` |
| Created a new package | Create `packages/<name>.md` |
| Created a new app | Create `apps/<name>.md` |

## Adding a New Source-to-Doc Mapping

If the auto-discovery doesn't cover your case (e.g. a new top-level config file), add it manually to `apps/devtools/src/lib/freshness.ts` in the `getDocMappings()` function:

```typescript
mappings.push({
  sourceLabel: "My New Config",
  sourcePath: "path/to/source",
  docPath: "developer/devnotes/my-doc.md",
  category: "config",
});
```

## Devnote File Format

All devnotes use YAML frontmatter:

```markdown
---
title: "Human-Readable Title"
section: "Packages"          # or "Apps", "Guides", "Global Configuration", "Team"
order: 0                     # Sort order within the section
---

# Title

Content here...
```

Sections and their expected prefixes:
- **Global Configuration** — `devnotes/0X-*.md`
- **Packages** — `devnotes/packages/<name>.md`
- **Apps** — `devnotes/apps/<name>.md`
- **Guides** — `devnotes/guides/<name>.md`
- **Team** — `devnotes/team/<name>.md`
