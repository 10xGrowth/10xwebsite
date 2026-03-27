export interface DocEntry {
  slug: string[];
  title: string;
  section: string;
  order: number;
  filePath: string;
}

export interface BacklogEntry {
  slug: string;
  title: string;
  updated: string;
  filePath: string;
}

export interface DocTree {
  [section: string]: DocEntry[];
}

// Search
export interface SearchResult {
  type: "devnote" | "backlog";
  slug: string;
  title: string;
  section?: string;
  snippet: string;
  matchCount: number;
}

// Schema browser
export interface SchemaColumn {
  name: string;
  type: string;
  nullable: boolean;
  defaultValue: string | null;
  isPrimaryKey: boolean;
  references: string | null;
}

export interface SchemaTable {
  name: string;
  dbName: string;
  columns: SchemaColumn[];
}

// Bug tracker
export interface BugEntry {
  slug: string;
  title: string;
  severity: "critical" | "high" | "medium" | "low";
  status: "open" | "in-progress" | "resolved" | "closed";
  app: string;
  reporter: string;
  created: string;
  filePath: string;
}

// Release notes
export interface ReleaseEntry {
  slug: string;
  title: string;
  status: "draft" | "testing" | "released";
  created: string;
  released: string;
  version: string;
  commits: number;
  contributors: string[];
  apps: string[];
  packages: string[];
  filePath: string;
}

// App config viewer
export interface AppConfigSummary {
  slug: string;
  name: string;
  domain: string;
  email: string;
  features: Record<string, { enabled: boolean; route?: string }>;
  navLinks: { label: string; href: string }[];
}
