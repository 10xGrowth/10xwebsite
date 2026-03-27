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
