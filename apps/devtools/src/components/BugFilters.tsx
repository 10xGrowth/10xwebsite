"use client";

import { useState } from "react";
import Link from "next/link";
import type { BugEntry } from "@/lib/types";
import { Bug, Plus, AlertCircle, Clock, CheckCircle2, XCircle } from "lucide-react";

const SEVERITY_COLORS: Record<string, string> = {
  critical: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  high: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  low: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
};

const STATUS_COLORS: Record<string, string> = {
  open: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  "in-progress": "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  resolved: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  closed: "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400",
};

const STATUS_ICONS: Record<string, React.ReactNode> = {
  open: <AlertCircle className="h-3 w-3" />,
  "in-progress": <Clock className="h-3 w-3" />,
  resolved: <CheckCircle2 className="h-3 w-3" />,
  closed: <XCircle className="h-3 w-3" />,
};

interface BugFiltersProps {
  bugs: BugEntry[];
}

export function BugList({ bugs }: BugFiltersProps) {
  const [severity, setSeverity] = useState("all");
  const [status, setStatus] = useState("all");
  const [app, setApp] = useState("all");

  const apps = Array.from(new Set(bugs.map((b) => b.app).filter(Boolean))).sort();

  const filtered = bugs.filter((b) => {
    if (severity !== "all" && b.severity !== severity) return false;
    if (status !== "all" && b.status !== status) return false;
    if (app !== "all" && b.app !== app) return false;
    return true;
  });

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <select
          value={severity}
          onChange={(e) => setSeverity(e.target.value)}
          className="px-3 py-1.5 text-sm bg-card border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="all">All Severity</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="px-3 py-1.5 text-sm bg-card border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="all">All Status</option>
          <option value="open">Open</option>
          <option value="in-progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closed</option>
        </select>

        {apps.length > 0 && (
          <select
            value={app}
            onChange={(e) => setApp(e.target.value)}
            className="px-3 py-1.5 text-sm bg-card border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">All Apps</option>
            {apps.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        )}

        <div className="flex-1" />

        <Link
          href="/bugs/new"
          className="flex items-center gap-1.5 px-4 py-1.5 text-sm rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          Report Bug
        </Link>
      </div>

      {/* Bug List */}
      <div className="bg-card border border-border rounded-lg divide-y divide-border">
        {filtered.length === 0 ? (
          <div className="px-4 py-12 text-center text-muted-foreground">
            <Bug className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No bugs found</p>
          </div>
        ) : (
          filtered.map((bug) => (
            <Link
              key={bug.slug}
              href={`/bugs/${bug.slug}`}
              className="flex items-center gap-3 px-4 py-3 hover:bg-accent/30 transition-colors group"
            >
              {/* Status icon */}
              <span className={STATUS_COLORS[bug.status]?.split(" ")[1] || "text-gray-500"}>
                {STATUS_ICONS[bug.status]}
              </span>

              {/* Title & meta */}
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate group-hover:text-primary transition-colors">
                  {bug.title}
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  {bug.app && (
                    <span className="text-[11px] text-muted-foreground">{bug.app}</span>
                  )}
                  {bug.reporter && (
                    <span className="text-[11px] text-muted-foreground">by {bug.reporter}</span>
                  )}
                  {bug.created && (
                    <span className="text-[11px] text-muted-foreground">{bug.created}</span>
                  )}
                </div>
              </div>

              {/* Badges */}
              <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${SEVERITY_COLORS[bug.severity] || ""}`}>
                {bug.severity}
              </span>
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium ${STATUS_COLORS[bug.status] || ""}`}>
                {bug.status}
              </span>
            </Link>
          ))
        )}
      </div>

      <div className="text-xs text-muted-foreground">
        {filtered.length} of {bugs.length} bugs shown
      </div>
    </div>
  );
}
