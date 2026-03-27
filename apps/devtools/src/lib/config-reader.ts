import fs from "fs";
import path from "path";
import type { AppConfigSummary } from "./types";

const APPS_DIR = path.join(process.cwd(), "../../apps");

export function readAppConfigs(): AppConfigSummary[] {
  if (!fs.existsSync(APPS_DIR)) return [];

  const appDirs = fs
    .readdirSync(APPS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name !== "devtools");

  const results: AppConfigSummary[] = [];

  for (const dir of appDirs) {
    const configPath = path.join(APPS_DIR, dir.name, "src", "config.ts");
    if (!fs.existsSync(configPath)) continue;

    const source = fs.readFileSync(configPath, "utf-8");
    const config = parseConfigFile(source);
    if (config) results.push(config);
  }

  return results.sort((a, b) => a.slug.localeCompare(b.slug));
}

function parseConfigFile(source: string): AppConfigSummary | null {
  const slug = extractString(source, "slug");
  const name = extractString(source, "name");
  const domain = extractString(source, "domain");
  const email = extractString(source, "email");

  if (!slug || !name) return null;

  const features = parseFeatures(source);
  const navLinks = parseNavLinks(source);

  return { slug, name, domain: domain || "", email: email || "", features, navLinks };
}

function extractString(source: string, key: string): string | null {
  const match = source.match(new RegExp(`${key}:\\s*"([^"]+)"`));
  return match ? match[1] : null;
}

function parseFeatures(source: string): Record<string, { enabled: boolean; route?: string }> {
  const features: Record<string, { enabled: boolean; route?: string }> = {};

  // Find the features block
  const featuresMatch = source.match(/features:\s*\{([\s\S]*?)\n\s*\},\s*\n\s*navLinks/);
  if (!featuresMatch) return features;

  const block = featuresMatch[1];

  // Match each feature key and its enabled + route values
  const featureRegex = /(\w+):\s*\{[\s\S]*?enabled:\s*(true|false)[\s\S]*?\}/g;
  let match: RegExpExecArray | null;

  while ((match = featureRegex.exec(block)) !== null) {
    const [fullMatch, featureName, enabled] = match;
    const routeMatch = fullMatch.match(/route:\s*"([^"]+)"/);
    features[featureName] = {
      enabled: enabled === "true",
      route: routeMatch ? routeMatch[1] : undefined,
    };
  }

  return features;
}

function parseNavLinks(source: string): { label: string; href: string }[] {
  const links: { label: string; href: string }[] = [];

  const navMatch = source.match(/navLinks:\s*\[([\s\S]*?)\]\s*[,;]?\s*\}/);
  if (!navMatch) return links;

  const block = navMatch[1];
  const linkRegex = /\{\s*label:\s*"([^"]+)"\s*,\s*href:\s*"([^"]+)"/g;
  let match: RegExpExecArray | null;

  while ((match = linkRegex.exec(block)) !== null) {
    links.push({ label: match[1], href: match[2] });
  }

  return links;
}
