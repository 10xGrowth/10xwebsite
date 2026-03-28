/**
 * Enhanced release note generator — reads git log + diff for richer context.
 * Used by /update-docs slash command and DevTools API.
 *
 * Usage: node scripts/doc-generators/release-doc.mjs
 * Output: { date, commits, grouped, contributors, filesChanged, diffStats }
 */

import { execSync } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(__filename), "../..");

function run(cmd) {
  try {
    return execSync(cmd, { cwd: ROOT, encoding: "utf-8", timeout: 15000 }).trim();
  } catch {
    return "";
  }
}

// Parse commits
const raw = run('git log main..pre-main --no-merges --format="COMMIT:%h|%an|%s" --name-only');
if (!raw) {
  console.log(JSON.stringify({ date: new Date().toISOString().slice(0, 10), commits: [], grouped: {}, contributors: [], filesChanged: [], diffStats: null }));
  process.exit(0);
}

const commits = [];
let current = null;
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

// Group by area
function classifyFile(filePath) {
  const appMatch = filePath.match(/^apps\/([^/]+)\//);
  if (appMatch) return appMatch[1];
  const pkgMatch = filePath.match(/^packages\/([^/]+)\//);
  if (pkgMatch) return `@platform/${pkgMatch[1]}`;
  if (filePath.startsWith("developer/")) return "documentation";
  if (filePath.startsWith("scripts/")) return "scripts";
  return "other";
}

const grouped = {};
for (const commit of commits) {
  const areas = new Set();
  for (const file of commit.files) areas.add(classifyFile(file));
  if (areas.size === 0) areas.add("other");
  for (const area of areas) {
    if (!grouped[area]) grouped[area] = [];
    grouped[area].push({ hash: commit.hash, author: commit.author, message: commit.message });
  }
}

// Contributors
const counts = {};
for (const c of commits) counts[c.author] = (counts[c.author] || 0) + 1;
const contributors = Object.entries(counts)
  .map(([name, count]) => ({ name, count }))
  .sort((a, b) => b.count - a.count);

// All unique files changed
const allFiles = new Set();
for (const c of commits) for (const f of c.files) allFiles.add(f);

// Diff stats (insertions/deletions)
const diffStat = run("git diff --stat main..pre-main");
const diffNumstat = run("git diff --numstat main..pre-main");
const fileStats = [];
if (diffNumstat) {
  for (const line of diffNumstat.split("\n")) {
    const parts = line.split("\t");
    if (parts.length >= 3) {
      fileStats.push({
        insertions: parseInt(parts[0]) || 0,
        deletions: parseInt(parts[1]) || 0,
        file: parts[2],
      });
    }
  }
}

const totalInsertions = fileStats.reduce((s, f) => s + f.insertions, 0);
const totalDeletions = fileStats.reduce((s, f) => s + f.deletions, 0);

// Affected apps and packages
const affectedApps = [];
const affectedPackages = [];
for (const area of Object.keys(grouped)) {
  if (area.startsWith("@platform/")) affectedPackages.push(area.replace("@platform/", ""));
  else if (!["other", "documentation", "scripts"].includes(area)) affectedApps.push(area);
}

const output = {
  date: new Date().toISOString().slice(0, 10),
  commitCount: commits.length,
  commits: commits.map((c) => ({ hash: c.hash, author: c.author, message: c.message, fileCount: c.files.length })),
  grouped,
  contributors,
  affectedApps,
  affectedPackages,
  filesChanged: [...allFiles].sort(),
  filesChangedCount: allFiles.size,
  diffStats: {
    totalInsertions,
    totalDeletions,
    topFiles: fileStats.sort((a, b) => (b.insertions + b.deletions) - (a.insertions + a.deletions)).slice(0, 20),
  },
};

console.log(JSON.stringify(output, null, 2));
