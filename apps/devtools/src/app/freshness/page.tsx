import Link from "next/link";
import { checkFreshness, type FreshnessEntry } from "@/lib/freshness";
import {
  CheckCircle2,
  AlertTriangle,
  FileQuestion,
  FileX,
  ExternalLink,
  Pencil,
  Database,
  Package,
  AppWindow,
  Settings,
  ShieldCheck,
  ShieldAlert,
} from "lucide-react";
import { UpdateDocsButton } from "./UpdateDocsButton";

export const dynamic = "force-dynamic";

const STATUS_CONFIG: Record<
  FreshnessEntry["status"],
  { label: string; icon: typeof CheckCircle2; color: string; bg: string }
> = {
  fresh: {
    label: "Fresh",
    icon: CheckCircle2,
    color: "text-green-600 dark:text-green-400",
    bg: "bg-green-100 dark:bg-green-900/30",
  },
  stale: {
    label: "Stale",
    icon: AlertTriangle,
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-100 dark:bg-amber-900/30",
  },
  "missing-doc": {
    label: "Missing Doc",
    icon: FileQuestion,
    color: "text-red-600 dark:text-red-400",
    bg: "bg-red-100 dark:bg-red-900/30",
  },
  "missing-source": {
    label: "No Source",
    icon: FileX,
    color: "text-gray-500",
    bg: "bg-gray-100 dark:bg-gray-800",
  },
};

const CATEGORY_ICON: Record<string, typeof Database> = {
  schema: Database,
  package: Package,
  app: AppWindow,
  config: Settings,
};

function formatDate(date: Date | null): string {
  if (!date) return "—";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function docSlug(docPath: string): string {
  // developer/devnotes/packages/db.md -> packages/db
  return docPath
    .replace("developer/devnotes/", "")
    .replace(/\.md$/, "");
}

export default function FreshnessPage() {
  const entries = checkFreshness();

  const summary = {
    total: entries.length,
    fresh: entries.filter((e) => e.status === "fresh").length,
    stale: entries.filter((e) => e.status === "stale").length,
    missingDoc: entries.filter((e) => e.status === "missing-doc").length,
  };

  const healthPercent =
    summary.total > 0
      ? Math.round((summary.fresh / summary.total) * 100)
      : 100;

  // Group by category
  const grouped: Record<string, FreshnessEntry[]> = {};
  for (const entry of entries) {
    if (!grouped[entry.category]) grouped[entry.category] = [];
    grouped[entry.category].push(entry);
  }

  const categoryOrder = ["schema", "package", "app", "config"];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Documentation Freshness</h1>
        <p className="text-muted-foreground mt-1">
          Tracks whether devnotes are up to date with their source files
        </p>
      </div>

      {/* Health Score */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-1">
            {healthPercent >= 80 ? (
              <ShieldCheck className="h-5 w-5 text-green-500" />
            ) : (
              <ShieldAlert className="h-5 w-5 text-amber-500" />
            )}
            <span className="text-sm text-muted-foreground">Health</span>
          </div>
          <div className="text-3xl font-bold">{healthPercent}%</div>
          <div className="mt-2 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                healthPercent >= 80
                  ? "bg-green-500"
                  : healthPercent >= 50
                    ? "bg-amber-500"
                    : "bg-red-500"
              }`}
              style={{ width: `${healthPercent}%` }}
            />
          </div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-sm text-muted-foreground mb-1">Fresh</div>
          <div className="text-3xl font-bold text-green-600">{summary.fresh}</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-sm text-muted-foreground mb-1">Stale</div>
          <div className="text-3xl font-bold text-amber-600">{summary.stale}</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-sm text-muted-foreground mb-1">Missing</div>
          <div className="text-3xl font-bold text-red-600">{summary.missingDoc}</div>
        </div>
      </div>

      {/* Update All Button */}
      {(summary.stale > 0 || summary.missingDoc > 0) && (
        <UpdateDocsButton staleCount={summary.stale + summary.missingDoc} />
      )}

      {/* Grouped entries */}
      {categoryOrder.map((cat) => {
        const items = grouped[cat];
        if (!items || items.length === 0) return null;
        const CatIcon = CATEGORY_ICON[cat] || Settings;
        const categoryLabel =
          cat === "schema"
            ? "Database & Schema"
            : cat === "package"
              ? "Shared Packages"
              : cat === "app"
                ? "Applications"
                : "Global Configuration";

        return (
          <div key={cat}>
            <div className="flex items-center gap-2 mb-3">
              <CatIcon className="h-4 w-4 text-muted-foreground" />
              <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                {categoryLabel}
              </h2>
            </div>
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-accent/30">
                    <th className="text-left px-4 py-2 font-medium">Source</th>
                    <th className="text-left px-4 py-2 font-medium">Documentation</th>
                    <th className="text-left px-4 py-2 font-medium">Source Modified</th>
                    <th className="text-left px-4 py-2 font-medium">Doc Modified</th>
                    <th className="text-left px-4 py-2 font-medium">Status</th>
                    <th className="px-4 py-2"></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((entry) => {
                    const cfg = STATUS_CONFIG[entry.status];
                    const StatusIcon = cfg.icon;
                    return (
                      <tr
                        key={entry.sourcePath + entry.docPath}
                        className="border-b border-border last:border-0 hover:bg-accent/20 transition-colors"
                      >
                        <td className="px-4 py-3">
                          <div className="font-medium">{entry.sourceLabel}</div>
                          <div className="text-xs text-muted-foreground font-mono">
                            {entry.sourcePath}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="text-xs text-muted-foreground font-mono">
                            {entry.docPath}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {formatDate(entry.sourceModified)}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {formatDate(entry.docModified)}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${cfg.bg} ${cfg.color}`}
                          >
                            <StatusIcon className="h-3 w-3" />
                            {cfg.label}
                            {entry.status === "stale" && entry.staleDays > 0 && (
                              <span className="opacity-75">({entry.staleDays}d)</span>
                            )}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            {entry.status === "missing-doc" ? (
                              <Link
                                href="/devnotes/new"
                                className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                              >
                                <Pencil className="h-3 w-3" />
                                Create
                              </Link>
                            ) : entry.status !== "missing-source" ? (
                              <Link
                                href={`/devnotes/${docSlug(entry.docPath)}`}
                                className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                              >
                                <ExternalLink className="h-3 w-3" />
                                View
                              </Link>
                            ) : null}
                            {(entry.status === "stale" || entry.status === "missing-doc") && (
                              <UpdateDocsButton
                                staleCount={1}
                                target={entry.category}
                                compact
                              />
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}

      {/* How it works */}
      <div className="bg-accent/30 border border-border rounded-lg p-5 text-sm text-muted-foreground space-y-2">
        <h3 className="font-medium text-foreground">How freshness is tracked</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            Each source file/directory is mapped to its corresponding devnote in{" "}
            <code className="text-xs bg-accent px-1 py-0.5 rounded">lib/freshness.ts</code>
          </li>
          <li>Git commit timestamps are compared — if the source was committed more recently than the doc, it is marked <strong>stale</strong></li>
          <li>New packages and apps are auto-discovered and checked for matching devnotes</li>
          <li>
            A git pre-commit hook warns when schema or package changes are committed without doc updates
          </li>
        </ul>
      </div>
    </div>
  );
}
