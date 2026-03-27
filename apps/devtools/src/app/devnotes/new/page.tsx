"use client";

import { useState } from "react";
import { DocBreadcrumb } from "@/components/DocBreadcrumb";
import { MarkdownEditor } from "@/components/MarkdownEditor";

const SUBFOLDER_TO_SECTION: Record<string, string> = {
  "(root)": "Global Configuration",
  packages: "Packages",
  apps: "Apps",
  guides: "Guides",
  team: "Team",
};

const SUBFOLDER_OPTIONS = Object.keys(SUBFOLDER_TO_SECTION);

function getTemplate(section: string): string {
  if (section === "Team") {
    return `---
title: ""
section: "Team"
order: 99
---

# Name

## Role


## Responsibilities
-

## Contact
- Email:
`;
  }
  return `---
title: ""
section: "${section}"
order: 99
---

# Title

Content goes here.
`;
}

export default function NewDevnotePage() {
  const [slug, setSlug] = useState("");
  const [subfolder, setSubfolder] = useState("(root)");
  const [started, setStarted] = useState(false);

  const fullSlug = subfolder === "(root)" ? slug : `${subfolder}/${slug}`;

  const section = SUBFOLDER_TO_SECTION[subfolder] || "Global Configuration";

  if (started && slug) {
    return (
      <>
        <DocBreadcrumb items={[{ label: "New Document" }]} />
        <MarkdownEditor
          initialContent={getTemplate(section)}
          slug={fullSlug}
          apiEndpoint="/api/devnotes"
          backUrl={`/devnotes/${fullSlug}`}
          isNew
        />
      </>
    );
  }

  return (
    <>
      <DocBreadcrumb items={[{ label: "New Document" }]} />
      <div className="max-w-md space-y-4">
        <h1 className="text-xl font-semibold">Create New Documentation</h1>

        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">
            Subfolder
          </label>
          <select
            value={subfolder}
            onChange={(e) => setSubfolder(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-card border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {SUBFOLDER_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt === "(root)" ? "devnotes/ (root)" : `devnotes/${opt}/`}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">
            File name (without .md)
          </label>
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value.replace(/[^a-zA-Z0-9_-]/g, ""))}
            placeholder="e.g. my-new-doc"
            className="w-full px-3 py-2 text-sm bg-card border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
          />
          {slug && (
            <p className="mt-1 text-xs text-muted-foreground">
              Will create: <code>developer/devnotes/{fullSlug}.md</code>
            </p>
          )}
        </div>

        <button
          onClick={() => setStarted(true)}
          disabled={!slug}
          className="px-4 py-2 text-sm rounded-md bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors"
        >
          Create & Edit
        </button>
      </div>
    </>
  );
}
