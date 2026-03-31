/**
 * Scans a package's src/ directory and outputs structured JSON.
 * Used by /update-docs slash command and DevTools API.
 *
 * Usage: node scripts/doc-generators/package-doc.mjs <package-name>
 * Example: node scripts/doc-generators/package-doc.mjs community
 * Output: { name, components, hooks, actions, exports, serverExports, deps }
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(__filename), "../..");

const pkgName = process.argv[2];
if (!pkgName) {
  console.error("Usage: node package-doc.mjs <package-name>");
  process.exit(1);
}

const pkgDir = path.join(ROOT, "packages", pkgName);
const srcDir = path.join(pkgDir, "src");

if (!fs.existsSync(srcDir)) {
  console.error(`Package source not found: ${srcDir}`);
  process.exit(1);
}

// Recursively collect all files
function walkDir(dir, prefix = "") {
  const results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      results.push(...walkDir(path.join(dir, entry.name), rel));
    } else {
      results.push(rel);
    }
  }
  return results;
}

const allFiles = walkDir(srcDir);

// Categorize files
const components = allFiles.filter(
  (f) => f.endsWith(".tsx") && !f.includes(".test.") && !f.includes(".spec.")
);
const hooks = allFiles.filter((f) => /use-[^/]+\.ts$/.test(f) || /use[A-Z][^/]*\.ts$/.test(f));
const actions = allFiles.filter((f) => f.includes("actions") && f.endsWith(".ts"));
const libs = allFiles.filter(
  (f) =>
    f.endsWith(".ts") &&
    !f.endsWith(".tsx") &&
    !hooks.includes(f) &&
    !actions.includes(f) &&
    f !== "index.ts" &&
    f !== "server.ts"
);

// Parse exports from index.ts
function parseExports(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const content = fs.readFileSync(filePath, "utf-8");
  const exports = [];
  const lines = content.split("\n");
  for (const line of lines) {
    // export { X, Y } from "./file"
    const namedMatch = line.match(/export\s*\{([^}]+)\}\s*from/);
    if (namedMatch) {
      const names = namedMatch[1].split(",").map((n) => n.trim().split(/\s+as\s+/).pop().trim());
      exports.push(...names.filter(Boolean));
      continue;
    }
    // export * from "./file"
    const starMatch = line.match(/export\s*\*\s*from\s*["']([^"']+)["']/);
    if (starMatch) {
      exports.push(`* from ${starMatch[1]}`);
      continue;
    }
    // export type { X } from "./file"
    const typeMatch = line.match(/export\s+type\s*\{([^}]+)\}\s*from/);
    if (typeMatch) {
      const names = typeMatch[1].split(",").map((n) => n.trim());
      exports.push(...names.map((n) => `type ${n}`).filter(Boolean));
    }
  }
  return exports;
}

const indexExports = parseExports(path.join(srcDir, "index.ts"));
const serverExports = parseExports(path.join(srcDir, "server.ts"));

// Read package.json for deps
let deps = {};
const pkgJsonPath = path.join(pkgDir, "package.json");
if (fs.existsSync(pkgJsonPath)) {
  const pkgJson = JSON.parse(fs.readFileSync(pkgJsonPath, "utf-8"));
  deps = pkgJson.dependencies || {};
}

// Extract component names from file content
function getDefaultExportName(filePath) {
  try {
    const content = fs.readFileSync(path.join(srcDir, filePath), "utf-8");
    // function ComponentName or export function ComponentName or export default function ComponentName
    const funcMatch = content.match(
      /(?:export\s+(?:default\s+)?)?function\s+([A-Z]\w+)/
    );
    if (funcMatch) return funcMatch[1];
    // const ComponentName =
    const constMatch = content.match(/(?:export\s+)?const\s+([A-Z]\w+)\s*[=:]/);
    if (constMatch) return constMatch[1];
    return path.basename(filePath, path.extname(filePath));
  } catch {
    return path.basename(filePath, path.extname(filePath));
  }
}

const output = {
  name: pkgName,
  importPath: `@platform/${pkgName}`,
  srcPath: `packages/${pkgName}/src/`,
  totalFiles: allFiles.length,
  components: components.map((f) => ({
    file: f,
    name: getDefaultExportName(f),
  })),
  componentCount: components.length,
  hooks: hooks.map((f) => ({
    file: f,
    name: path.basename(f, ".ts"),
  })),
  hookCount: hooks.length,
  actions: actions.map((f) => ({
    file: f,
    name: path.basename(f, ".ts"),
  })),
  actionCount: actions.length,
  libs: libs.map((f) => ({
    file: f,
    name: path.basename(f, path.extname(f)),
  })),
  libCount: libs.length,
  exports: {
    client: indexExports,
    server: serverExports,
  },
  dependencies: deps,
};

console.log(JSON.stringify(output, null, 2));
