import fs from "fs";
import path from "path";
import Link from "next/link";
import { getStats, getRecentFiles, getBugFiles, getReleaseFiles } from "@/lib/markdown";
import { checkFreshness } from "@/lib/freshness";
import { getPendingCommitCount } from "@/lib/release-generator";
import {
  FileText,
  ClipboardList,
  AppWindow,
  Package,
  Database,
  Terminal,
  Plus,
  Clock,
  ArrowRight,
  Bug,
  AlertTriangle,
  CheckCircle2,
  FileQuestion,
  ShieldAlert,
  Rocket,
  GitCommit,
} from "lucide-react";

function countDirs(dir: string): number {
  if (!fs.existsSync(dir)) return 0;
  return fs.readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory()).length;
}

function relativeTime(date: Date): string {
  const now = Date.now();
  const diff = now - date.getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return date.toLocaleDateString();
}

export default function HomePage() {
  const stats = getStats();
  const recentFiles = getRecentFiles(8);
  const appsDir = path.join(process.cwd(), "../../apps");
  const pkgsDir = path.join(process.cwd(), "../../packages");
  const appsCount = countDirs(appsDir) - 1; // exclude devtools itself
  const packagesCount = countDirs(pkgsDir);

  const bugFiles = getBugFiles();
  const openBugs = bugFiles.filter((b) => b.status === "open" || b.status === "in-progress").length;

  const freshness = checkFreshness();
  const staleEntries = freshness.filter((e) => e.status === "stale" || e.status === "missing-doc");
  const freshCount = freshness.filter((e) => e.status === "fresh").length;

  const releaseFiles = getReleaseFiles();
  const pendingReleases = releaseFiles.filter((r) => r.status === "draft" || r.status === "testing");
  const pendingCommits = getPendingCommitCount();

  const statCards = [
    { label: "Dev Notes", value: stats.devnotesCount, icon: FileText, href: "#", color: "text-blue-500" },
    { label: "Backlog Items", value: stats.backlogCount, icon: ClipboardList, href: "#", color: "text-amber-500" },
    { label: "Open Bugs", value: openBugs, icon: Bug, href: "/bugs", color: "text-red-500" },
    { label: "Releases", value: stats.releasesCount, icon: Rocket, href: "/releases", color: "text-green-500" },
    { label: "Apps", value: appsCount, icon: AppWindow, href: "/apps", color: "text-emerald-500" },
    { label: "Packages", value: packagesCount, icon: Package, href: "#", color: "text-purple-500" },
  ];

  const quickActions = [
    { label: "New Dev Note", description: "Create documentation", icon: Plus, href: "/devnotes/new", color: "bg-blue-500/10 text-blue-500" },
    { label: "New Backlog", description: "Add a backlog item", icon: Plus, href: "/backlog/new", color: "bg-amber-500/10 text-amber-500" },
    { label: "Report Bug", description: "Track a new bug", icon: Bug, href: "/bugs/new", color: "bg-red-500/10 text-red-500" },
    { label: "New Release", description: "Generate release notes", icon: Rocket, href: "/releases/new", color: "bg-green-500/10 text-green-500" },
    { label: "Schema Browser", description: "Explore database tables", icon: Database, href: "/schema", color: "bg-green-500/10 text-green-500" },
    { label: "App Configs", description: "Compare app settings", icon: AppWindow, href: "/apps", color: "bg-purple-500/10 text-purple-500" },
    { label: "Doc Freshness", description: "Audit stale documentation", icon: ShieldAlert, href: "/freshness", color: "bg-cyan-500/10 text-cyan-500" },
    { label: "Commands", description: "Copy common scripts", icon: Terminal, href: "/commands", color: "bg-orange-500/10 text-orange-500" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">DevTools Dashboard</h1>
        <p className="text-muted-foreground mt-1">Developer documentation, tools, and project overview</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="bg-card border border-border rounded-lg p-4 flex items-start gap-3"
          >
            <div className={`p-2 rounded-md bg-accent/50 ${card.color}`}>
              <card.icon className="h-4 w-4" />
            </div>
            <div>
              <div className="text-2xl font-bold">{card.value}</div>
              <div className="text-xs text-muted-foreground">{card.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Doc Freshness Alert */}
      {staleEntries.length > 0 ? (
        <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              <h2 className="font-semibold text-amber-900 dark:text-amber-200">
                {staleEntries.length} doc{staleEntries.length === 1 ? "" : "s"} need attention
              </h2>
            </div>
            <Link
              href="/freshness"
              className="text-xs font-medium text-amber-700 dark:text-amber-300 hover:underline"
            >
              View all &rarr;
            </Link>
          </div>
          <div className="space-y-2">
            {staleEntries.slice(0, 5).map((entry) => (
              <div
                key={entry.docPath}
                className="flex items-center gap-3 text-sm"
              >
                {entry.status === "missing-doc" ? (
                  <FileQuestion className="h-4 w-4 text-red-500 shrink-0" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0" />
                )}
                <span className="font-medium text-foreground">{entry.sourceLabel}</span>
                <span className="text-muted-foreground">
                  {entry.status === "missing-doc"
                    ? "— no documentation exists"
                    : `— doc is ${entry.staleDays}d behind source`}
                </span>
              </div>
            ))}
            {staleEntries.length > 5 && (
              <div className="text-xs text-amber-600 dark:text-amber-400 pl-7">
                +{staleEntries.length - 5} more...
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-4 flex items-center gap-3">
          <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
          <div>
            <span className="font-medium text-green-900 dark:text-green-200">All {freshCount} docs are up to date</span>
            <span className="text-sm text-green-700 dark:text-green-400 ml-2">
              <Link href="/freshness" className="hover:underline">View freshness audit &rarr;</Link>
            </span>
          </div>
        </div>
      )}

      {/* Pending Release */}
      {pendingCommits > 0 && (
        <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <GitCommit className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <div>
                <span className="font-medium text-blue-900 dark:text-blue-200">
                  {pendingCommits} commit{pendingCommits === 1 ? "" : "s"} on pre-main awaiting release
                </span>
                {pendingReleases.length > 0 ? (
                  <span className="text-sm text-blue-700 dark:text-blue-400 ml-2">
                    &middot; <Link href={`/releases/${pendingReleases[0].slug}`} className="hover:underline">
                      {pendingReleases[0].title} ({pendingReleases[0].status})
                    </Link>
                  </span>
                ) : (
                  <span className="text-sm text-blue-700 dark:text-blue-400 ml-2">
                    &middot; No release notes drafted yet
                  </span>
                )}
              </div>
            </div>
            <Link
              href={pendingReleases.length > 0 ? `/releases/${pendingReleases[0].slug}` : "/releases/new"}
              className="px-3 py-1.5 text-xs font-medium rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              {pendingReleases.length > 0 ? "View Draft" : "Generate Notes"}
            </Link>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div>
        <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-3">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {quickActions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="group bg-card border border-border rounded-lg p-4 hover:border-primary/30 hover:shadow-sm transition-all"
            >
              <div className={`inline-flex p-2 rounded-md mb-2 ${action.color}`}>
                <action.icon className="h-4 w-4" />
              </div>
              <div className="text-sm font-medium group-hover:text-primary transition-colors">{action.label}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{action.description}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Recent Activity</h2>
        </div>
        <div className="bg-card border border-border rounded-lg divide-y divide-border">
          {recentFiles.length === 0 ? (
            <div className="p-4 text-sm text-muted-foreground text-center">No files found</div>
          ) : (
            recentFiles.map((file) => {
              const href =
                file.type === "devnote"
                  ? `/devnotes/${file.slug}`
                  : file.type === "release"
                    ? `/releases/${file.slug}`
                    : `/backlog/${file.slug}`;
              return (
                <Link
                  key={`${file.type}-${file.slug}`}
                  href={href}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-accent/30 transition-colors group"
                >
                  {file.type === "devnote" ? (
                    <FileText className="h-4 w-4 text-blue-500 shrink-0" />
                  ) : file.type === "release" ? (
                    <Rocket className="h-4 w-4 text-green-500 shrink-0" />
                  ) : (
                    <ClipboardList className="h-4 w-4 text-amber-500 shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate group-hover:text-primary transition-colors">
                      {file.title}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {file.type === "devnote" ? "Documentation" : file.type === "release" ? "Release" : "Backlog"}
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground shrink-0">
                    {relativeTime(file.modified)}
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                </Link>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
