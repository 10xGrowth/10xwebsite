import { execSync } from "child_process";
import fs from "fs";
import path from "path";

const ROOT = path.join(process.cwd(), "../..");

export interface DocMapping {
  /** Human-readable label for the source */
  sourceLabel: string;
  /** Source file or directory (relative to repo root) */
  sourcePath: string;
  /** Corresponding devnote file (relative to repo root) */
  docPath: string;
  /** Category for grouping */
  category: "schema" | "package" | "app" | "config";
}

export interface FreshnessEntry extends DocMapping {
  status: "fresh" | "stale" | "missing-doc" | "missing-source";
  sourceModified: Date | null;
  docModified: Date | null;
  /** How many days the doc is behind the source */
  staleDays: number;
}

/**
 * Defines which source files map to which devnotes.
 * This is the single source of truth for doc coverage.
 */
export function getDocMappings(): DocMapping[] {
  const mappings: DocMapping[] = [
    // Database schema
    {
      sourceLabel: "Database Schema",
      sourcePath: "packages/db/src/schema.ts",
      docPath: "developer/devnotes/03-database.md",
      category: "schema",
    },
    {
      sourceLabel: "DB Package",
      sourcePath: "packages/db/src",
      docPath: "developer/devnotes/packages/db.md",
      category: "package",
    },
    {
      sourceLabel: "Seed Data",
      sourcePath: "packages/db/src/seed.ts",
      docPath: "developer/devnotes/packages/db.md",
      category: "schema",
    },
  ];

  // Auto-discover packages
  const pkgsDir = path.join(ROOT, "packages");
  if (fs.existsSync(pkgsDir)) {
    const pkgs = fs.readdirSync(pkgsDir, { withFileTypes: true })
      .filter((d) => d.isDirectory() && d.name !== "db") // db already added above
      .map((d) => d.name);

    for (const pkg of pkgs) {
      const srcDir = path.join(pkgsDir, pkg, "src");
      if (!fs.existsSync(srcDir)) continue;
      mappings.push({
        sourceLabel: `@platform/${pkg}`,
        sourcePath: `packages/${pkg}/src`,
        docPath: `developer/devnotes/packages/${pkg}.md`,
        category: "package",
      });
    }
  }

  // Auto-discover apps (exclude devtools)
  const appsDir = path.join(ROOT, "apps");
  if (fs.existsSync(appsDir)) {
    const apps = fs.readdirSync(appsDir, { withFileTypes: true })
      .filter((d) => d.isDirectory() && d.name !== "devtools")
      .map((d) => d.name);

    for (const app of apps) {
      mappings.push({
        sourceLabel: `${app} app`,
        sourcePath: `apps/${app}/src`,
        docPath: `developer/devnotes/apps/${app}.md`,
        category: "app",
      });
    }
  }

  // Global config files
  mappings.push(
    {
      sourceLabel: "Environment Variables",
      sourcePath: "apps/10xgrowth/.env.local",
      docPath: "developer/devnotes/01-environment-variables.md",
      category: "config",
    },
    {
      sourceLabel: "Tailwind Config",
      sourcePath: "packages/tailwind-config",
      docPath: "developer/devnotes/04-tailwind-config.md",
      category: "config",
    },
    {
      sourceLabel: "Deployment",
      sourcePath: "turbo.json",
      docPath: "developer/devnotes/02-deployment.md",
      category: "config",
    },
  );

  return mappings;
}

/**
 * Get the last git commit date for a file or directory.
 * Falls back to filesystem mtime if git fails.
 */
function getLastModified(relativePath: string): Date | null {
  const absPath = path.join(ROOT, relativePath);

  // Check existence — for directories check the dir, for files check the file
  const stat = fs.existsSync(absPath) ? fs.statSync(absPath) : null;
  if (!stat) return null;

  try {
    // For directories, get the most recent commit touching any file inside
    const gitCmd = stat.isDirectory()
      ? `git log -1 --format=%aI -- "${relativePath}"`
      : `git log -1 --format=%aI -- "${relativePath}"`;

    const result = execSync(gitCmd, {
      cwd: ROOT,
      encoding: "utf-8",
      timeout: 5000,
    }).trim();

    if (result) return new Date(result);
  } catch {
    // git not available or file not tracked
  }

  // Fallback to filesystem mtime
  return stat.mtime;
}

/**
 * Check freshness of all doc mappings.
 * A doc is "stale" if the source was modified more recently than the doc.
 */
export function checkFreshness(): FreshnessEntry[] {
  const mappings = getDocMappings();
  const results: FreshnessEntry[] = [];

  for (const mapping of mappings) {
    const sourceModified = getLastModified(mapping.sourcePath);
    const docModified = getLastModified(mapping.docPath);

    let status: FreshnessEntry["status"];
    let staleDays = 0;

    if (!sourceModified) {
      status = "missing-source";
    } else if (!docModified) {
      status = "missing-doc";
    } else if (sourceModified > docModified) {
      status = "stale";
      staleDays = Math.floor(
        (sourceModified.getTime() - docModified.getTime()) / (1000 * 60 * 60 * 24)
      );
    } else {
      status = "fresh";
    }

    results.push({
      ...mapping,
      status,
      sourceModified,
      docModified,
      staleDays,
    });
  }

  // Sort: missing-doc first, then stale (by staleDays desc), then fresh
  const ORDER: Record<string, number> = {
    "missing-doc": 0,
    stale: 1,
    "missing-source": 2,
    fresh: 3,
  };

  results.sort((a, b) => {
    const statusDiff = (ORDER[a.status] ?? 9) - (ORDER[b.status] ?? 9);
    if (statusDiff !== 0) return statusDiff;
    return b.staleDays - a.staleDays;
  });

  return results;
}

/**
 * Summary stats for the dashboard.
 */
export function getFreshnessSummary(): {
  total: number;
  fresh: number;
  stale: number;
  missingDoc: number;
} {
  const entries = checkFreshness();
  return {
    total: entries.length,
    fresh: entries.filter((e) => e.status === "fresh").length,
    stale: entries.filter((e) => e.status === "stale").length,
    missingDoc: entries.filter((e) => e.status === "missing-doc").length,
  };
}
