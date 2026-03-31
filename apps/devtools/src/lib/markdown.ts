import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { DocEntry, BacklogEntry, BugEntry, ReleaseEntry, DocTree } from "./types";

const DEVELOPER_DIR = path.join(process.cwd(), "../../developer");
const DEVNOTES_DIR = path.join(DEVELOPER_DIR, "devnotes");
const BACKLOG_DIR = path.join(DEVELOPER_DIR, "backlog");
const BUGS_DIR = path.join(DEVELOPER_DIR, "bugs");
const RELEASES_DIR = path.join(DEVELOPER_DIR, "releases");

function scanMarkdownFiles(dir: string, basePath: string[] = []): { filePath: string; slug: string[] }[] {
  const results: { filePath: string; slug: string[] }[] = [];
  if (!fs.existsSync(dir)) return results;

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...scanMarkdownFiles(fullPath, [...basePath, entry.name]));
    } else if (entry.name.endsWith(".md")) {
      const slugName = entry.name.replace(/\.md$/, "");
      results.push({ filePath: fullPath, slug: [...basePath, slugName] });
    }
  }
  return results;
}

export function getDocTree(): DocTree {
  const files = scanMarkdownFiles(DEVNOTES_DIR);
  const entries: DocEntry[] = [];

  for (const file of files) {
    const raw = fs.readFileSync(file.filePath, "utf-8");
    const { data } = matter(raw);
    entries.push({
      slug: file.slug,
      title: (data.title as string) || file.slug[file.slug.length - 1],
      section: (data.section as string) || "Uncategorized",
      order: (data.order as number) ?? 99,
      filePath: file.filePath,
    });
  }

  const tree: DocTree = {};
  for (const entry of entries) {
    if (!tree[entry.section]) tree[entry.section] = [];
    tree[entry.section].push(entry);
  }

  // Sort each section by order
  for (const section of Object.keys(tree)) {
    tree[section].sort((a, b) => a.order - b.order);
  }

  return tree;
}

export function getBacklogFiles(): BacklogEntry[] {
  if (!fs.existsSync(BACKLOG_DIR)) return [];

  const entries = fs.readdirSync(BACKLOG_DIR).filter((f) => f.endsWith(".md"));
  const results: BacklogEntry[] = [];

  for (const fileName of entries) {
    const filePath = path.join(BACKLOG_DIR, fileName);
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data } = matter(raw);
    results.push({
      slug: fileName.replace(/\.md$/, ""),
      title: (data.title as string) || fileName.replace(/\.md$/, ""),
      updated: (data.updated as string) || "",
      filePath,
    });
  }

  return results.sort((a, b) => a.title.localeCompare(b.title));
}

export function readMarkdownFile(slugParts: string[]): { frontmatter: Record<string, unknown>; content: string } | null {
  const filePath = path.join(DEVNOTES_DIR, ...slugParts) + ".md";
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { frontmatter: data, content };
}

export function readBacklogFile(slug: string): { frontmatter: Record<string, unknown>; content: string } | null {
  const filePath = path.join(BACKLOG_DIR, slug + ".md");
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { frontmatter: data, content };
}

export function readReadme(): { content: string } | null {
  const filePath = path.join(DEVELOPER_DIR, "README.md");
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { content } = matter(raw);
  return { content };
}

// ── Write / Delete operations ──

export function readRawMarkdownFile(slugParts: string[]): string | null {
  const filePath = path.join(DEVNOTES_DIR, ...slugParts) + ".md";
  if (!fs.existsSync(filePath)) return null;
  return fs.readFileSync(filePath, "utf-8");
}

export function readRawBacklogFile(slug: string): string | null {
  const filePath = path.join(BACKLOG_DIR, slug + ".md");
  if (!fs.existsSync(filePath)) return null;
  return fs.readFileSync(filePath, "utf-8");
}

export function writeDevnoteFile(slugParts: string[], rawContent: string): void {
  const filePath = path.join(DEVNOTES_DIR, ...slugParts) + ".md";
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, rawContent, "utf-8");
}

export function deleteDevnoteFile(slugParts: string[]): boolean {
  const filePath = path.join(DEVNOTES_DIR, ...slugParts) + ".md";
  if (!fs.existsSync(filePath)) return false;
  fs.unlinkSync(filePath);
  return true;
}

export function writeBacklogFile(slug: string, rawContent: string): void {
  const filePath = path.join(BACKLOG_DIR, slug + ".md");
  if (!fs.existsSync(BACKLOG_DIR)) {
    fs.mkdirSync(BACKLOG_DIR, { recursive: true });
  }
  fs.writeFileSync(filePath, rawContent, "utf-8");
}

export function deleteBacklogFileOnDisk(slug: string): boolean {
  const filePath = path.join(BACKLOG_DIR, slug + ".md");
  if (!fs.existsSync(filePath)) return false;
  fs.unlinkSync(filePath);
  return true;
}

export function devnoteFileExists(slugParts: string[]): boolean {
  const filePath = path.join(DEVNOTES_DIR, ...slugParts) + ".md";
  return fs.existsSync(filePath);
}

export function backlogFileExists(slug: string): boolean {
  const filePath = path.join(BACKLOG_DIR, slug + ".md");
  return fs.existsSync(filePath);
}

// ── Bug operations ──

const SEVERITY_ORDER: Record<string, number> = { critical: 0, high: 1, medium: 2, low: 3 };
const STATUS_ORDER: Record<string, number> = { open: 0, "in-progress": 1, resolved: 2, closed: 3 };

export function getBugFiles(): BugEntry[] {
  if (!fs.existsSync(BUGS_DIR)) return [];

  const entries = fs.readdirSync(BUGS_DIR).filter((f) => f.endsWith(".md"));
  const results: BugEntry[] = [];

  for (const fileName of entries) {
    const filePath = path.join(BUGS_DIR, fileName);
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data } = matter(raw);
    results.push({
      slug: fileName.replace(/\.md$/, ""),
      title: (data.title as string) || fileName.replace(/\.md$/, ""),
      severity: (data.severity as BugEntry["severity"]) || "medium",
      status: (data.status as BugEntry["status"]) || "open",
      app: (data.app as string) || "",
      reporter: (data.reporter as string) || "",
      created: (data.created as string) || "",
      filePath,
    });
  }

  return results.sort((a, b) => {
    const statusDiff = (STATUS_ORDER[a.status] ?? 9) - (STATUS_ORDER[b.status] ?? 9);
    if (statusDiff !== 0) return statusDiff;
    return (SEVERITY_ORDER[a.severity] ?? 9) - (SEVERITY_ORDER[b.severity] ?? 9);
  });
}

export function readBugFile(slug: string): { frontmatter: Record<string, unknown>; content: string } | null {
  const filePath = path.join(BUGS_DIR, slug + ".md");
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { frontmatter: data, content };
}

export function readRawBugFile(slug: string): string | null {
  const filePath = path.join(BUGS_DIR, slug + ".md");
  if (!fs.existsSync(filePath)) return null;
  return fs.readFileSync(filePath, "utf-8");
}

export function writeBugFile(slug: string, rawContent: string): void {
  if (!fs.existsSync(BUGS_DIR)) {
    fs.mkdirSync(BUGS_DIR, { recursive: true });
  }
  fs.writeFileSync(path.join(BUGS_DIR, slug + ".md"), rawContent, "utf-8");
}

export function deleteBugFile(slug: string): boolean {
  const filePath = path.join(BUGS_DIR, slug + ".md");
  if (!fs.existsSync(filePath)) return false;
  fs.unlinkSync(filePath);
  return true;
}

export function bugFileExists(slug: string): boolean {
  return fs.existsSync(path.join(BUGS_DIR, slug + ".md"));
}

// ── Release operations ──

const RELEASE_STATUS_ORDER: Record<string, number> = { draft: 0, testing: 1, released: 2 };

export function getReleaseFiles(): ReleaseEntry[] {
  if (!fs.existsSync(RELEASES_DIR)) return [];

  const entries = fs.readdirSync(RELEASES_DIR).filter((f) => f.endsWith(".md"));
  const results: ReleaseEntry[] = [];

  for (const fileName of entries) {
    const filePath = path.join(RELEASES_DIR, fileName);
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data } = matter(raw);
    results.push({
      slug: fileName.replace(/\.md$/, ""),
      title: (data.title as string) || fileName.replace(/\.md$/, ""),
      status: (data.status as ReleaseEntry["status"]) || "draft",
      created: (data.created as string) || "",
      released: (data.released as string) || "",
      version: (data.version as string) || "",
      commits: (data.commits as number) || 0,
      contributors: (data.contributors as string[]) || [],
      apps: (data.apps as string[]) || [],
      packages: (data.packages as string[]) || [],
      filePath,
    });
  }

  return results.sort((a, b) => {
    const statusDiff = (RELEASE_STATUS_ORDER[a.status] ?? 9) - (RELEASE_STATUS_ORDER[b.status] ?? 9);
    if (statusDiff !== 0) return statusDiff;
    return b.created.localeCompare(a.created);
  });
}

export function readReleaseFile(slug: string): { frontmatter: Record<string, unknown>; content: string } | null {
  const filePath = path.join(RELEASES_DIR, slug + ".md");
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { frontmatter: data, content };
}

export function readRawReleaseFile(slug: string): string | null {
  const filePath = path.join(RELEASES_DIR, slug + ".md");
  if (!fs.existsSync(filePath)) return null;
  return fs.readFileSync(filePath, "utf-8");
}

export function writeReleaseFile(slug: string, rawContent: string): void {
  if (!fs.existsSync(RELEASES_DIR)) {
    fs.mkdirSync(RELEASES_DIR, { recursive: true });
  }
  fs.writeFileSync(path.join(RELEASES_DIR, slug + ".md"), rawContent, "utf-8");
}

export function deleteReleaseFile(slug: string): boolean {
  const filePath = path.join(RELEASES_DIR, slug + ".md");
  if (!fs.existsSync(filePath)) return false;
  fs.unlinkSync(filePath);
  return true;
}

export function releaseFileExists(slug: string): boolean {
  return fs.existsSync(path.join(RELEASES_DIR, slug + ".md"));
}

// ── Stats & Recent files ──

export function getStats(): { devnotesCount: number; backlogCount: number; sectionsCount: number; releasesCount: number } {
  const devnoteFiles = scanMarkdownFiles(DEVNOTES_DIR);
  const backlogFiles = getBacklogFiles();
  const releaseFiles = getReleaseFiles();
  const sections = new Set<string>();
  for (const file of devnoteFiles) {
    const raw = fs.readFileSync(file.filePath, "utf-8");
    const { data } = matter(raw);
    sections.add((data.section as string) || "Uncategorized");
  }
  return {
    devnotesCount: devnoteFiles.length,
    backlogCount: backlogFiles.length,
    sectionsCount: sections.size,
    releasesCount: releaseFiles.length,
  };
}

export function getRecentFiles(limit: number = 8): Array<{
  type: "devnote" | "backlog" | "release";
  slug: string;
  title: string;
  modified: Date;
}> {
  const results: Array<{ type: "devnote" | "backlog" | "release"; slug: string; title: string; modified: Date }> = [];

  const devnoteFiles = scanMarkdownFiles(DEVNOTES_DIR);
  for (const file of devnoteFiles) {
    const stat = fs.statSync(file.filePath);
    const raw = fs.readFileSync(file.filePath, "utf-8");
    const { data } = matter(raw);
    results.push({
      type: "devnote",
      slug: file.slug.join("/"),
      title: (data.title as string) || file.slug[file.slug.length - 1],
      modified: stat.mtime,
    });
  }

  const backlogEntries = getBacklogFiles();
  for (const entry of backlogEntries) {
    const stat = fs.statSync(entry.filePath);
    results.push({
      type: "backlog",
      slug: entry.slug,
      title: entry.title,
      modified: stat.mtime,
    });
  }

  const releaseEntries = getReleaseFiles();
  for (const entry of releaseEntries) {
    const stat = fs.statSync(entry.filePath);
    results.push({
      type: "release",
      slug: entry.slug,
      title: entry.title,
      modified: stat.mtime,
    });
  }

  results.sort((a, b) => b.modified.getTime() - a.modified.getTime());
  return results.slice(0, limit);
}

// ── Search ──

export function searchAllFiles(query: string): import("./types").SearchResult[] {
  const q = query.toLowerCase();
  const results: import("./types").SearchResult[] = [];

  const devnoteFiles = scanMarkdownFiles(DEVNOTES_DIR);
  for (const file of devnoteFiles) {
    const raw = fs.readFileSync(file.filePath, "utf-8");
    const { data, content } = matter(raw);
    const title = (data.title as string) || file.slug[file.slug.length - 1];
    const fullText = (title + " " + content).toLowerCase();
    const matchCount = fullText.split(q).length - 1;
    if (matchCount > 0) {
      const idx = fullText.indexOf(q);
      const start = Math.max(0, idx - 40);
      const end = Math.min(fullText.length, idx + q.length + 60);
      const snippet = (start > 0 ? "..." : "") + fullText.substring(start, end) + (end < fullText.length ? "..." : "");
      results.push({
        type: "devnote",
        slug: file.slug.join("/"),
        title,
        section: (data.section as string) || undefined,
        snippet,
        matchCount,
      });
    }
  }

  const backlogEntries = getBacklogFiles();
  for (const entry of backlogEntries) {
    const raw = fs.readFileSync(entry.filePath, "utf-8");
    const { content } = matter(raw);
    const fullText = (entry.title + " " + content).toLowerCase();
    const matchCount = fullText.split(q).length - 1;
    if (matchCount > 0) {
      const idx = fullText.indexOf(q);
      const start = Math.max(0, idx - 40);
      const end = Math.min(fullText.length, idx + q.length + 60);
      const snippet = (start > 0 ? "..." : "") + fullText.substring(start, end) + (end < fullText.length ? "..." : "");
      results.push({
        type: "backlog",
        slug: entry.slug,
        title: entry.title,
        snippet,
        matchCount,
      });
    }
  }

  results.sort((a, b) => b.matchCount - a.matchCount);
  return results.slice(0, 50);
}
