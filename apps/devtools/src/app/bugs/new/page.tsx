"use client";

import { useState } from "react";
import { DocBreadcrumb } from "@/components/DocBreadcrumb";
import { MarkdownEditor } from "@/components/MarkdownEditor";

const today = new Date().toISOString().slice(0, 10);

const DEFAULT_TEMPLATE = `---
title: ""
severity: "medium"
status: "open"
app: ""
reporter: ""
created: "${today}"
---

## Description


## Steps to Reproduce
1.

## Expected Behavior


## Actual Behavior

`;

export default function NewBugPage() {
  const [slug, setSlug] = useState("");
  const [started, setStarted] = useState(false);

  if (started && slug) {
    return (
      <>
        <DocBreadcrumb items={[{ label: "Bugs", href: "/bugs" }, { label: "Report Bug" }]} />
        <MarkdownEditor
          initialContent={DEFAULT_TEMPLATE}
          slug={slug}
          apiEndpoint="/api/bugs"
          backUrl={`/bugs/${slug}`}
          isNew
        />
      </>
    );
  }

  return (
    <>
      <DocBreadcrumb items={[{ label: "Bugs", href: "/bugs" }, { label: "Report Bug" }]} />
      <div className="max-w-md space-y-4">
        <h1 className="text-xl font-semibold">Report a Bug</h1>

        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">
            File name (without .md)
          </label>
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value.replace(/[^a-zA-Z0-9_-]/g, ""))}
            placeholder="e.g. login-redirect-loop"
            className="w-full px-3 py-2 text-sm bg-card border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
          />
          {slug && (
            <p className="mt-1 text-xs text-muted-foreground">
              Will create: <code>developer/bugs/{slug}.md</code>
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
