# Update Documentation

Automatically update all stale developer documentation based on current source code and git history.

## Steps

### 1. Detect stale docs

Run the freshness checker to find what needs updating:

```bash
node scripts/check-freshness.mjs --stale-only
```

This outputs a JSON array of stale/missing docs with `{ sourceLabel, sourcePath, docPath, category, status, staleDays }`.

If no stale docs are found, report "All documentation is up to date" and stop.

### 2. For each stale doc, update based on its category

#### Database docs (`category: "schema"`)
**Targets:** `developer/devnotes/03-database.md`, `developer/devnotes/packages/db.md`

1. Run `node scripts/doc-generators/schema-doc.mjs` to get table/enum/type counts and structure
2. Read `packages/db/src/schema.ts` for full context
3. Read the existing doc file to understand its template and structure
4. Update:
   - Table count in headings
   - Table listings (add new tables, update modified ones, keep unchanged ones)
   - Enum listings with current values
   - Zod schema listings
   - Type export listings
5. NEVER remove content that's still accurate — only add/update

#### Package devnotes (`category: "package"`)
**Target:** `developer/devnotes/packages/<name>.md`

1. Run `node scripts/doc-generators/package-doc.mjs <name>` to get component/hook/action/export data
2. Read key source files: `index.ts`, `server.ts`, and any new files
3. Read the existing doc file for its template
4. Update:
   - Component count and table
   - Hook count and table (with args/returns)
   - Action count and table
   - Export listings (client and server)
   - Any new sections for new subsystems
5. Preserve the existing doc structure and frontmatter exactly

#### App devnotes (`category: "app"`)
**Target:** `developer/devnotes/apps/<name>.md`

1. Read `apps/<name>/src/config.ts` for navigation links and app config
2. Scan `apps/<name>/src/app/` for routes (directory listing)
3. Read the existing doc file for its template
4. Update:
   - Route listings
   - Feature descriptions
   - Navigation items
   - Any new pages/sections

#### Backlog (`category: "backlog"`)
**Target:** `developer/backlog/<area>.md`

1. Run `node scripts/doc-generators/backlog-doc.mjs <area>` to get item analysis and suggestions
2. Review suggestions for items that may have been completed (matched against recent commits)
3. For items with `suggestion: "likely-completed"`:
   - Move to the "Completed" section with today's date
   - Update status to `completed (YYYY-MM-DD)`
4. For items with `suggestion: "possibly-in-progress"`:
   - Update status to `in-progress` if currently `not-started`
5. Update the `updated` frontmatter date to today
6. Ask the user to confirm before making status changes

### 3. Check for missing release notes

Run `node scripts/doc-generators/release-doc.mjs` to check for pending commits.

If `commitCount > 0` and no draft release note exists for today:
1. Use the JSON output to create a rich release note at `developer/releases/YYYY-MM-DD.md`
2. Write a contextual summary (not just commit messages) by reading the actual code changes
3. Group changes by feature, not just by file area
4. Use the standard frontmatter format:
   ```yaml
   ---
   title: "Release YYYY-MM-DD"
   status: "draft"
   created: "YYYY-MM-DD"
   released: ""
   version: "YYYY-MM-DD"
   commits: <count>
   contributors:
     - "Name"
   apps:
     - slug
   packages:
     - name
   ---
   ```

### 4. Report

After all updates, list:
- Files updated with a one-line summary of what changed
- Files that were already fresh (skipped)
- Any items that need manual review (e.g., backlog status changes)

## Rules

- NEVER delete existing content that is still accurate
- Preserve frontmatter format exactly as found in existing files
- Update counts and tables to match current source code
- Add new items, update changed items, keep unchanged items as-is
- Use the exact doc template and structure from existing files
- For backlog status changes, confirm with the user before writing
- When updating a doc, also update the `updated` date if the frontmatter has one
- Keep markdown formatting consistent with the rest of the file
