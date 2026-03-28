/**
 * Standalone freshness checker — mirrors apps/devtools/src/lib/freshness.ts
 * Outputs JSON to stdout for Claude Code slash commands to consume.
 *
 * Usage: node scripts/check-freshness.mjs [--stale-only]
 */

import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(__filename), "..");

const staleOnly = process.argv.includes("--stale-only");

function getDocMappings() {
  const mappings = [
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
    const pkgs = fs
      .readdirSync(pkgsDir, { withFileTypes: true })
      .filter((d) => d.isDirectory() && d.name !== "db")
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
    const apps = fs
      .readdirSync(appsDir, { withFileTypes: true })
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

  // Global config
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
    }
  );

  // Backlog files — map package/app sources to their backlog docs
  const backlogDir = path.join(ROOT, "developer", "backlog");
  if (fs.existsSync(backlogDir)) {
    const backlogFiles = fs
      .readdirSync(backlogDir)
      .filter((f) => f.endsWith(".md"))
      .map((f) => f.replace(".md", ""));

    for (const slug of backlogFiles) {
      // Try to match backlog slug to a package or app source
      const pkgSrc = path.join(ROOT, "packages", slug, "src");
      const appSrc = path.join(ROOT, "apps", slug, "src");
      if (fs.existsSync(pkgSrc)) {
        mappings.push({
          sourceLabel: `${slug} backlog`,
          sourcePath: `packages/${slug}/src`,
          docPath: `developer/backlog/${slug}.md`,
          category: "backlog",
        });
      } else if (fs.existsSync(appSrc)) {
        mappings.push({
          sourceLabel: `${slug} backlog`,
          sourcePath: `apps/${slug}/src`,
          docPath: `developer/backlog/${slug}.md`,
          category: "backlog",
        });
      }
    }
  }

  return mappings;
}

function getLastModified(relativePath) {
  const absPath = path.join(ROOT, relativePath);
  let stat;
  try {
    stat = fs.statSync(absPath);
  } catch {
    return null;
  }

  try {
    const result = execSync(`git log -1 --format=%aI -- "${relativePath}"`, {
      cwd: ROOT,
      encoding: "utf-8",
      timeout: 5000,
    }).trim();
    if (result) return new Date(result);
  } catch {
    // git not available
  }

  return stat.mtime;
}

function checkFreshness() {
  const mappings = getDocMappings();
  const results = [];

  for (const mapping of mappings) {
    const sourceModified = getLastModified(mapping.sourcePath);
    const docModified = getLastModified(mapping.docPath);

    let status;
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
      staleDays,
      sourceModified: sourceModified ? sourceModified.toISOString() : null,
      docModified: docModified ? docModified.toISOString() : null,
    });
  }

  // Sort: missing-doc first, then stale by days desc, then fresh
  const ORDER = { "missing-doc": 0, stale: 1, "missing-source": 2, fresh: 3 };
  results.sort((a, b) => {
    const statusDiff = (ORDER[a.status] ?? 9) - (ORDER[b.status] ?? 9);
    if (statusDiff !== 0) return statusDiff;
    return b.staleDays - a.staleDays;
  });

  return results;
}

const results = checkFreshness();
const output = staleOnly
  ? results.filter((r) => r.status === "stale" || r.status === "missing-doc")
  : results;

console.log(JSON.stringify(output, null, 2));
