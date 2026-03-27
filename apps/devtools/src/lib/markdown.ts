import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { DocEntry, BacklogEntry, DocTree } from "./types";

const DEVELOPER_DIR = path.join(process.cwd(), "../../developer");
const DEVNOTES_DIR = path.join(DEVELOPER_DIR, "devnotes");
const BACKLOG_DIR = path.join(DEVELOPER_DIR, "backlog");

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
