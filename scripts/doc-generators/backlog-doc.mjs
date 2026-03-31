/**
 * Analyzes a backlog file against git history to detect completed items.
 * Used by /update-docs slash command and DevTools API.
 *
 * Usage: node scripts/doc-generators/backlog-doc.mjs <area>
 * Example: node scripts/doc-generators/backlog-doc.mjs community
 * Output: { area, items: [...], recentCommits: [...], suggestions: [...] }
 */

import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(__filename), "../..");

const area = process.argv[2];
if (!area) {
  console.error("Usage: node backlog-doc.mjs <area>");
  process.exit(1);
}

const backlogPath = path.join(ROOT, "developer", "backlog", `${area}.md`);
if (!fs.existsSync(backlogPath)) {
  console.error(`Backlog file not found: ${backlogPath}`);
  process.exit(1);
}

// Parse the backlog file
const content = fs.readFileSync(backlogPath, "utf-8");
const lines = content.split("\n");

// Extract frontmatter
let title = "";
let updated = "";
const frontmatterMatch = content.match(/---\n([\s\S]*?)\n---/);
if (frontmatterMatch) {
  const fm = frontmatterMatch[1];
  const titleMatch = fm.match(/title:\s*"([^"]+)"/);
  if (titleMatch) title = titleMatch[1];
  const updatedMatch = fm.match(/updated:\s*"([^"]+)"/);
  if (updatedMatch) updated = updatedMatch[1];
}

// Parse items by section
const items = [];
let currentSection = "";
let currentItem = null;

for (const line of lines) {
  // Section headers: ## Completed, ## High Priority, etc.
  const sectionMatch = line.match(/^##\s+(.+)/);
  if (sectionMatch) {
    if (currentItem) items.push(currentItem);
    currentItem = null;
    currentSection = sectionMatch[1].trim();
    continue;
  }

  // Item headers: ### Item Title
  const itemMatch = line.match(/^###\s+(.+)/);
  if (itemMatch) {
    if (currentItem) items.push(currentItem);
    currentItem = {
      title: itemMatch[1].trim(),
      section: currentSection,
      priority: "",
      status: "",
      description: "",
      scope: "",
    };
    continue;
  }

  if (!currentItem) continue;

  // Parse item fields
  const priorityMatch = line.match(/\*\*Priority:\*\*\s*(.+)/);
  if (priorityMatch) currentItem.priority = priorityMatch[1].trim();

  const statusMatch = line.match(/\*\*Status:\*\*\s*(.+)/);
  if (statusMatch) currentItem.status = statusMatch[1].trim();

  const descMatch = line.match(/\*\*Description:\*\*\s*(.+)/);
  if (descMatch) currentItem.description = descMatch[1].trim();

  const scopeMatch = line.match(/\*\*Scope:\*\*\s*(.+)/);
  if (scopeMatch) currentItem.scope = scopeMatch[1].trim();
}
if (currentItem) items.push(currentItem);

// Get recent commits for this area
function getRecentCommits() {
  // Determine source paths for this area
  const paths = [];
  const pkgSrc = path.join(ROOT, "packages", area);
  const appSrc = path.join(ROOT, "apps", area);
  if (fs.existsSync(pkgSrc)) paths.push(`packages/${area}/`);
  if (fs.existsSync(appSrc)) paths.push(`apps/${area}/`);
  if (paths.length === 0) return [];

  try {
    const pathArgs = paths.map((p) => `"${p}"`).join(" ");
    const raw = execSync(
      `git log --since="30 days ago" --no-merges --format="%h|%an|%s|%aI" -- ${pathArgs}`,
      { cwd: ROOT, encoding: "utf-8", timeout: 10000 }
    ).trim();
    if (!raw) return [];
    return raw.split("\n").map((line) => {
      const parts = line.split("|");
      return {
        hash: parts[0],
        author: parts[1],
        message: parts.slice(2, -1).join("|"),
        date: parts[parts.length - 1],
      };
    });
  } catch {
    return [];
  }
}

const recentCommits = getRecentCommits();

// Generate suggestions by cross-referencing commits with backlog items
const suggestions = [];
const pendingItems = items.filter(
  (i) => i.status.includes("not-started") || i.status.includes("in-progress")
);

for (const item of pendingItems) {
  // Check if any recent commit message mentions keywords from the item title/description
  const keywords = item.title
    .toLowerCase()
    .split(/[\s&+,/]+/)
    .filter((w) => w.length > 3);

  const matchingCommits = recentCommits.filter((c) =>
    keywords.some((kw) => c.message.toLowerCase().includes(kw))
  );

  if (matchingCommits.length > 0) {
    suggestions.push({
      item: item.title,
      currentStatus: item.status,
      matchingCommits: matchingCommits.map((c) => ({
        hash: c.hash,
        message: c.message,
        date: c.date,
      })),
      suggestion:
        matchingCommits.length >= 2
          ? "likely-completed"
          : "possibly-in-progress",
    });
  }
}

const output = {
  area,
  backlogPath: `developer/backlog/${area}.md`,
  title,
  lastUpdated: updated,
  totalItems: items.length,
  completedCount: items.filter((i) => i.section === "Completed").length,
  pendingCount: pendingItems.length,
  items,
  recentCommits: recentCommits.slice(0, 20),
  suggestions,
};

console.log(JSON.stringify(output, null, 2));
