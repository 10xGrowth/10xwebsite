"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DocBreadcrumb } from "@/components/DocBreadcrumb";
import { MarkdownEditor } from "@/components/MarkdownEditor";
import { GitCommit, FileEdit } from "lucide-react";

const today = new Date().toISOString().slice(0, 10);

const DEFAULT_TEMPLATE = `---
title: "Release ${today}"
status: "draft"
created: "${today}"
released: ""
version: "${today}"
commits: 0
contributors: []
apps: []
packages: []
---

## Summary
<!-- Write a 1-3 sentence summary of what this release includes -->

## Changes

-

## Notes
<!-- Add any deployment notes, breaking changes, or follow-up tasks -->

`;

export default function NewReleasePage() {
  const router = useRouter();
  const [slug, setSlug] = useState(today);
  const [mode, setMode] = useState<"choose" | "manual">("choose");
  const [generating, setGenerating] = useState(false);

  async function handleGenerate() {
    setGenerating(true);
    try {
      const res = await fetch("/api/releases/generate", { method: "POST" });
      const data = await res.json();
      if (data.ok && data.slug) {
        router.push(`/releases/edit/${data.slug}`);
      }
    } catch {
      // silent
    } finally {
      setGenerating(false);
    }
  }

  if (mode === "manual" && slug) {
    return (
      <>
        <DocBreadcrumb items={[{ label: "Releases", href: "/releases" }, { label: "New Release" }]} />
        <MarkdownEditor
          initialContent={DEFAULT_TEMPLATE}
          slug={slug}
          apiEndpoint="/api/releases"
          backUrl={`/releases/${slug}`}
          isNew
        />
      </>
    );
  }

  return (
    <>
      <DocBreadcrumb items={[{ label: "Releases", href: "/releases" }, { label: "New Release" }]} />
      <div className="max-w-lg space-y-6">
        <h1 className="text-xl font-semibold">Create Release Notes</h1>

        {/* Option 1: Generate from Git */}
        <div className="bg-card border border-border rounded-lg p-5 space-y-3">
          <div className="flex items-center gap-2">
            <GitCommit className="h-5 w-5 text-green-600" />
            <h2 className="font-medium">Generate from Git</h2>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
              Recommended
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            Auto-generates a draft from all commits on <code className="text-xs bg-accent px-1 py-0.5 rounded">pre-main</code> that
            are not yet in <code className="text-xs bg-accent px-1 py-0.5 rounded">main</code>. Commits are grouped by app and package, with contributor stats.
          </p>
          <button
            onClick={handleGenerate}
            disabled={generating}
            className="flex items-center gap-1.5 px-4 py-2 text-sm rounded-md bg-green-600 text-white hover:bg-green-700 disabled:opacity-50 transition-colors"
          >
            <GitCommit className="h-3.5 w-3.5" />
            {generating ? "Generating..." : "Generate Draft & Edit"}
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-border" />
          <span className="text-xs text-muted-foreground">or</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Option 2: Manual */}
        <div className="bg-card border border-border rounded-lg p-5 space-y-3">
          <div className="flex items-center gap-2">
            <FileEdit className="h-5 w-5 text-blue-600" />
            <h2 className="font-medium">Write Manually</h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Start with a blank template and write the release notes yourself.
          </p>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1">
              File name (without .md)
            </label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value.replace(/[^a-zA-Z0-9_-]/g, ""))}
              placeholder="e.g. 2026-03-27"
              className="w-full px-3 py-2 text-sm bg-card border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
            />
            {slug && (
              <p className="mt-1 text-xs text-muted-foreground">
                Will create: <code>developer/releases/{slug}.md</code>
              </p>
            )}
          </div>

          <button
            onClick={() => setMode("manual")}
            disabled={!slug}
            className="px-4 py-2 text-sm rounded-md bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors"
          >
            Create & Edit
          </button>
        </div>
      </div>
    </>
  );
}
