import { execSync } from "child_process";
import path from "path";

const REPO_ROOT = path.join(process.cwd(), "../..");

interface ParsedCommit {
  hash: string;
  author: string;
  message: string;
  files: string[];
}

interface GroupedChanges {
  [area: string]: { hash: string; author: string; message: string }[];
}

/**
 * Get the number of non-merge commits on pre-main ahead of main.
 */
export function getPendingCommitCount(): number {
  try {
    const result = execSync(
      "git rev-list --count main..pre-main --no-merges",
      { cwd: REPO_ROOT, encoding: "utf-8", timeout: 5000 }
    ).trim();
    return parseInt(result, 10) || 0;
  } catch {
    return 0;
  }
}

/**
 * Parse git log between main and pre-main into structured commits.
 */
function parseGitLog(): ParsedCommit[] {
  let raw: string;
  try {
    raw = execSync(
      'git log main..pre-main --no-merges --format="COMMIT:%h|%an|%s" --name-only',
      { cwd: REPO_ROOT, encoding: "utf-8", timeout: 15000 }
    );
  } catch {
    return [];
  }

  const commits: ParsedCommit[] = [];
  let current: ParsedCommit | null = null;

  for (const line of raw.split("\n")) {
    if (line.startsWith("COMMIT:")) {
      if (current) commits.push(current);
      const parts = line.slice(7).split("|");
      current = {
        hash: parts[0] || "",
        author: parts[1] || "",
        message: parts.slice(2).join("|") || "",
        files: [],
      };
    } else if (current && line.trim()) {
      current.files.push(line.trim());
    }
  }
  if (current) commits.push(current);

  return commits;
}

/**
 * Determine which area a file belongs to based on its path.
 */
function classifyFile(filePath: string): string {
  // Apps
  const appMatch = filePath.match(/^apps\/([^/]+)\//);
  if (appMatch) return appMatch[1];

  // Packages
  const pkgMatch = filePath.match(/^packages\/([^/]+)\//);
  if (pkgMatch) return `@platform/${pkgMatch[1]}`;

  return "other";
}

/**
 * Group commits by area (app, package, or other).
 * A commit touching multiple areas appears in each.
 */
function groupCommits(commits: ParsedCommit[]): GroupedChanges {
  const groups: GroupedChanges = {};

  for (const commit of commits) {
    const areas = new Set<string>();
    for (const file of commit.files) {
      areas.add(classifyFile(file));
    }
    // If no files tracked (rare), put in "other"
    if (areas.size === 0) areas.add("other");

    for (const area of areas) {
      if (!groups[area]) groups[area] = [];
      groups[area].push({
        hash: commit.hash,
        author: commit.author,
        message: commit.message,
      });
    }
  }

  return groups;
}

/**
 * Collect contributor stats.
 */
function getContributorStats(commits: ParsedCommit[]): { name: string; count: number }[] {
  const counts: Record<string, number> = {};
  for (const c of commits) {
    counts[c.author] = (counts[c.author] || 0) + 1;
  }
  return Object.entries(counts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

/**
 * Generate a complete release note draft from git history.
 * Returns { slug, content } where content is the full markdown file.
 */
export function generateReleaseDraft(): { slug: string; content: string } {
  const today = new Date().toISOString().slice(0, 10);
  const commits = parseGitLog();
  const grouped = groupCommits(commits);
  const contributors = getContributorStats(commits);

  // Determine affected apps and packages
  const affectedApps: string[] = [];
  const affectedPackages: string[] = [];
  for (const area of Object.keys(grouped)) {
    if (area.startsWith("@platform/")) {
      affectedPackages.push(area.replace("@platform/", ""));
    } else if (area !== "other") {
      affectedApps.push(area);
    }
  }

  // Build frontmatter
  const frontmatter = [
    "---",
    `title: "Release ${today}"`,
    `status: "draft"`,
    `created: "${today}"`,
    `released: ""`,
    `version: "${today}"`,
    `commits: ${commits.length}`,
    `contributors:`,
    ...contributors.map((c) => `  - "${c.name}"`),
    `apps:`,
    ...(affectedApps.length > 0
      ? affectedApps.map((a) => `  - "${a}"`)
      : ["  []"]),
    `packages:`,
    ...(affectedPackages.length > 0
      ? affectedPackages.map((p) => `  - "${p}"`)
      : ["  []"]),
    "---",
  ].join("\n");

  // Build body
  const lines: string[] = [];
  lines.push("");
  lines.push("## Summary");
  lines.push("<!-- Write a 1-3 sentence summary of what this release includes -->");
  lines.push("");
  lines.push("## Changes by Area");

  // Sort areas: apps first (alphabetically), then packages, then other
  const areaOrder = (a: string) => {
    if (a === "other") return 2;
    if (a.startsWith("@platform/")) return 1;
    return 0;
  };
  const sortedAreas = Object.keys(grouped).sort((a, b) => {
    const orderDiff = areaOrder(a) - areaOrder(b);
    if (orderDiff !== 0) return orderDiff;
    return a.localeCompare(b);
  });

  for (const area of sortedAreas) {
    lines.push("");
    lines.push(`### ${area}`);
    for (const commit of grouped[area]) {
      lines.push(`- ${commit.message} (\`${commit.hash}\` — ${commit.author})`);
    }
  }

  lines.push("");
  lines.push("## Contributors");
  for (const c of contributors) {
    lines.push(`- **${c.name}** — ${c.count} commit${c.count === 1 ? "" : "s"}`);
  }

  lines.push("");
  lines.push("## Notes");
  lines.push("<!-- Add any deployment notes, breaking changes, or follow-up tasks -->");
  lines.push("");

  return {
    slug: today,
    content: frontmatter + lines.join("\n"),
  };
}
