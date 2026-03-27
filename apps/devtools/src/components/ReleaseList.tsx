"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReleaseEntry } from "@/lib/types";
import { Rocket, Plus, FileEdit, CheckCircle2, FlaskConical, Tag, Users, GitCommit } from "lucide-react";

const STATUS_COLORS: Record<string, string> = {
  draft: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  testing: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  released: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
};

const STATUS_ICONS: Record<string, React.ReactNode> = {
  draft: <FileEdit className="h-3 w-3" />,
  testing: <FlaskConical className="h-3 w-3" />,
  released: <CheckCircle2 className="h-3 w-3" />,
};

interface ReleaseListProps {
  releases: ReleaseEntry[];
}

export function ReleaseList({ releases }: ReleaseListProps) {
  const router = useRouter();
  const [status, setStatus] = useState("all");
  const [generating, setGenerating] = useState(false);

  const filtered = releases.filter((r) => {
    if (status !== "all" && r.status !== status) return false;
    return true;
  });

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

  return (
    <div className="space-y-4">
      {/* Filters & Actions */}
      <div className="flex items-center gap-3 flex-wrap">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="px-3 py-1.5 text-sm bg-card border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="all">All Status</option>
          <option value="draft">Draft</option>
          <option value="testing">Testing</option>
          <option value="released">Released</option>
        </select>

        <div className="flex-1" />

        <button
          onClick={handleGenerate}
          disabled={generating}
          className="flex items-center gap-1.5 px-4 py-1.5 text-sm rounded-md bg-green-600 text-white hover:bg-green-700 disabled:opacity-50 transition-colors"
        >
          <GitCommit className="h-3.5 w-3.5" />
          {generating ? "Generating..." : "Generate from Git"}
        </button>

        <Link
          href="/releases/new"
          className="flex items-center gap-1.5 px-4 py-1.5 text-sm rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          Manual
        </Link>
      </div>

      {/* Release List */}
      <div className="bg-card border border-border rounded-lg divide-y divide-border">
        {filtered.length === 0 ? (
          <div className="px-4 py-12 text-center text-muted-foreground">
            <Rocket className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No releases found</p>
          </div>
        ) : (
          filtered.map((release) => (
            <Link
              key={release.slug}
              href={`/releases/${release.slug}`}
              className="flex items-center gap-3 px-4 py-3 hover:bg-accent/30 transition-colors group"
            >
              {/* Status icon */}
              <span className={STATUS_COLORS[release.status]?.split(" ")[1] || "text-gray-500"}>
                {STATUS_ICONS[release.status]}
              </span>

              {/* Title & meta */}
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate group-hover:text-primary transition-colors">
                  {release.title}
                </div>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                    <Tag className="h-2.5 w-2.5" />
                    {release.version}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                    <GitCommit className="h-2.5 w-2.5" />
                    {release.commits} commits
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                    <Users className="h-2.5 w-2.5" />
                    {release.contributors.length} contributors
                  </span>
                  {release.created && (
                    <span className="text-[11px] text-muted-foreground">{release.created}</span>
                  )}
                </div>
              </div>

              {/* Apps pills */}
              <div className="hidden md:flex items-center gap-1">
                {release.apps.slice(0, 3).map((app) => (
                  <span
                    key={app}
                    className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-accent text-muted-foreground"
                  >
                    {app}
                  </span>
                ))}
                {release.apps.length > 3 && (
                  <span className="text-[10px] text-muted-foreground">+{release.apps.length - 3}</span>
                )}
              </div>

              {/* Status badge */}
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium ${STATUS_COLORS[release.status] || ""}`}>
                {STATUS_ICONS[release.status]}
                {release.status}
              </span>
            </Link>
          ))
        )}
      </div>

      <div className="text-xs text-muted-foreground">
        {filtered.length} of {releases.length} releases shown
      </div>
    </div>
  );
}
