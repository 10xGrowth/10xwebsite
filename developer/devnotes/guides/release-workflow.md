---
title: "Release Workflow"
section: "Guides"
order: 2
---

# Release Workflow

How to create, review, and ship release notes using the devtools app and `git-deploy.sh`.

## Overview

```
Feature branches → pre-main (staging) → main (production)
```

Release notes capture what shipped in each deploy cycle. They are semi-automated — the devtools app generates a draft from git history, and the team reviews and enhances it before deploy.

## Step-by-Step

### 1. Generate a Draft

Open devtools at http://localhost:3003 and either:

- **Dashboard**: Click "Generate Notes" in the pending release panel
- **Releases page** (`/releases`): Click "Generate from Git"
- **New release page** (`/releases/new`): Click "Generate Draft & Edit"

This runs `git log main..pre-main` and creates a markdown file at `developer/releases/{today's date}.md` with:
- All non-merge commits grouped by app and package
- Contributor stats with commit counts
- Frontmatter with affected apps, packages, and contributor list

### 2. Review & Edit the Draft

The generated draft opens in the markdown editor. The team should:

1. **Write a Summary** — Replace the `<!-- comment -->` with 1-3 sentences describing what this release includes
2. **Clean up commit messages** — Rewrite unclear ones, group related changes, remove noise
3. **Add deployment notes** — Breaking changes, migrations needed, environment variable changes
4. **Set status to "testing"** — Edit the frontmatter `status: "testing"` once the team is confident

### 3. Test on pre-main

The release notes sit as a `draft` or `testing` file while the team tests the staging branch. Anyone can view them at `/releases/{slug}` in devtools.

### 4. Deploy

Run the deploy script:

```bash
./scripts/git-deploy.sh
```

This script:
1. Merges `pre-main → main` (fast-forward only)
2. Pushes to origin and fork (triggers Vercel)
3. **Automatically** updates the release note:
   - Sets `status: "released"`
   - Sets `released: "{today's date}"`
   - Commits and pushes the change
   - Creates a git tag `v{version}` and pushes it

### 5. After Deploy

The release note is now visible in devtools with a green "released" badge. The git tag is available on GitHub.

## File Format

Release notes are stored in `developer/releases/` as markdown with YAML frontmatter:

```yaml
---
title: "Release 2026-03-27"
status: "draft"              # draft → testing → released
created: "2026-03-27"
released: ""                 # auto-filled by git-deploy.sh
version: "2026-03-27"        # used for git tag (v2026-03-27)
commits: 35
contributors:
  - "Ajay Sanghani"
  - "Sal0209"
apps:
  - "10xgrowth"
  - "sevapremi"
packages:
  - "community"
  - "auth"
---
```

## Status Lifecycle

| Status | Meaning | Set by |
|--------|---------|--------|
| `draft` | Auto-generated, needs review | Generate button |
| `testing` | Team has reviewed, pre-main is being tested | Manual frontmatter edit |
| `released` | Deployed to production | `git-deploy.sh` (automatic) |

## Multiple Releases in One Day

If you generate a second draft on the same day, the system appends a suffix: `2026-03-27-1.md`, `2026-03-27-2.md`, etc.

## Manual Release Notes

You can also create release notes manually via `/releases/new` → "Write Manually". Use this for:
- Hotfix releases
- Releases that don't follow the normal pre-main → main flow
- Retroactive documentation of past deploys

## Using /update-docs for Release Notes

The `/update-docs` Claude Code slash command can also generate release notes. It uses `scripts/doc-generators/release-doc.mjs` which produces richer output than the DevTools git-log generator:

- Groups changes by **feature** (not just file area)
- Includes **diff stats** (insertions/deletions per file)
- Claude reads the actual code to write contextual summaries
- Cross-references with affected apps and packages

To generate a release note via Claude Code:
1. Run `/update-docs` in Claude Code
2. It will detect pending commits on pre-main
3. If no draft exists for today, it creates one with a rich summary
4. Review and edit the generated note in DevTools or directly

This is complementary to the DevTools "Generate from Git" button — use whichever fits your workflow.

## Where to Find Release Notes

- **DevTools dashboard** — Shows pending commit count and links to the latest draft
- **DevTools sidebar** — "Releases" section with badge count for pending releases
- **`/releases` page** — Full list with status filters
- **Git tags** — Each released version creates a `v{date}` tag on GitHub
