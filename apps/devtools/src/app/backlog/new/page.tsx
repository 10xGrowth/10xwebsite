"use client";

import { useState } from "react";
import { DocBreadcrumb } from "@/components/DocBreadcrumb";
import { MarkdownEditor } from "@/components/MarkdownEditor";

const today = new Date().toISOString().slice(0, 10);

const DEFAULT_TEMPLATE = `---
title: ""
updated: "${today}"
---

# Backlog

## High Priority

### Task Title
- **Priority:** high
- **Status:** not-started
- **Description:** What and why
- **Scope:** Files/packages affected

## Medium Priority

## Low Priority
`;

export default function NewBacklogPage() {
  const [slug, setSlug] = useState("");
  const [started, setStarted] = useState(false);

  if (started && slug) {
    return (
      <>
        <DocBreadcrumb items={[{ label: "Backlog" }, { label: "New" }]} />
        <MarkdownEditor
          initialContent={DEFAULT_TEMPLATE}
          slug={slug}
          apiEndpoint="/api/backlog"
          backUrl={`/backlog/${slug}`}
          isNew
        />
      </>
    );
  }

  return (
    <>
      <DocBreadcrumb items={[{ label: "Backlog" }, { label: "New" }]} />
      <div className="max-w-md space-y-4">
        <h1 className="text-xl font-semibold">Create New Backlog</h1>

        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">
            File name (without .md)
          </label>
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value.replace(/[^a-zA-Z0-9_-]/g, ""))}
            placeholder="e.g. payments"
            className="w-full px-3 py-2 text-sm bg-card border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
          />
          {slug && (
            <p className="mt-1 text-xs text-muted-foreground">
              Will create: <code>developer/backlog/{slug}.md</code>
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
