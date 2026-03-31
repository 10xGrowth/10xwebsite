"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Package,
  AppWindow,
  Compass,
  ClipboardList,
  ChevronDown,
  ChevronRight,
  FileCode2,
  Plus,
  Database,
  Terminal,
  Users,
  FileText,
  Bug,
  ShieldCheck,
  Rocket,
} from "lucide-react";
import { useState } from "react";
import type { DocTree, BacklogEntry, BugEntry, ReleaseEntry } from "@/lib/types";
import { SearchInput } from "./SearchInput";

const SECTION_ICONS: Record<string, React.ReactNode> = {
  "Global Configuration": <BookOpen className="h-4 w-4" />,
  Packages: <Package className="h-4 w-4" />,
  Apps: <AppWindow className="h-4 w-4" />,
  Guides: <Compass className="h-4 w-4" />,
  Team: <Users className="h-4 w-4" />,
};

const DEFAULT_SECTION_ICON = <FileText className="h-4 w-4" />;

const SECTION_ORDER = ["Global Configuration", "Packages", "Apps", "Guides", "Team"];

interface DocSidebarProps {
  docTree: DocTree;
  backlogFiles: BacklogEntry[];
  bugFiles: BugEntry[];
  releaseFiles: ReleaseEntry[];
}

export function DocSidebar({ docTree, backlogFiles, bugFiles, releaseFiles }: DocSidebarProps) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = { backlog: true };
    for (const section of SECTION_ORDER) {
      initial[section] = true;
    }
    return initial;
  });

  const toggle = (key: string) =>
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));

  // Show sections in SECTION_ORDER first, then any extra sections from docTree
  const extraSections = Object.keys(docTree)
    .filter((s) => !SECTION_ORDER.includes(s) && docTree[s]?.length)
    .sort();
  const sortedSections = [
    ...SECTION_ORDER.filter((s) => docTree[s]?.length),
    ...extraSections,
  ];

  return (
    <aside className="w-64 h-full overflow-y-auto border-r border-border bg-card px-3 py-4 flex flex-col">
      {/* Header */}
      <Link href="/" className="flex items-center gap-2 px-2 mb-6">
        <FileCode2 className="h-5 w-5 text-primary" />
        <span className="font-semibold text-lg">DevTools</span>
      </Link>

      {/* Search */}
      <SearchInput />

      {/* Documentation Sections */}
      <div className="flex items-center justify-between mb-2 px-2">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Documentation
        </span>
        <Link
          href="/devnotes/new"
          className="p-1 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
          title="New document"
        >
          <Plus className="h-3.5 w-3.5" />
        </Link>
      </div>

      {sortedSections.map((section) => (
        <div key={section} className="mb-1">
          <button
            onClick={() => toggle(section)}
            className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium hover:bg-accent/50 transition-colors"
          >
            {SECTION_ICONS[section] || DEFAULT_SECTION_ICON}
            <span className="flex-1 text-left">{section}</span>
            {expanded[section] ? (
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            ) : (
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
            )}
          </button>

          {expanded[section] && (
            <div className="ml-4 mt-0.5 space-y-0.5">
              {docTree[section].map((entry) => {
                const href = `/devnotes/${entry.slug.join("/")}`;
                const isActive = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`block rounded-md px-2 py-1 text-sm transition-colors ${
                      isActive
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent/30"
                    }`}
                  >
                    {entry.title}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      ))}

      {/* Backlog Section */}
      <div className="flex items-center justify-between mt-6 mb-2 px-2">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Backlog
        </span>
        <Link
          href="/backlog/new"
          className="p-1 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
          title="New backlog"
        >
          <Plus className="h-3.5 w-3.5" />
        </Link>
      </div>

      <button
        onClick={() => toggle("backlog")}
        className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium hover:bg-accent/50 transition-colors"
      >
        <ClipboardList className="h-4 w-4" />
        <span className="flex-1 text-left">Tasks by Area</span>
        {expanded.backlog ? (
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
        ) : (
          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
        )}
      </button>

      {expanded.backlog && (
        <div className="ml-4 mt-0.5 space-y-0.5">
          {backlogFiles.map((entry) => {
            const href = `/backlog/${entry.slug}`;
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`block rounded-md px-2 py-1 text-sm transition-colors ${
                  isActive
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/30"
                }`}
              >
                {entry.title}
              </Link>
            );
          })}
        </div>
      )}

      {/* Bugs Section */}
      <div className="flex items-center justify-between mt-6 mb-2 px-2">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Bugs
          </span>
          {bugFiles.filter((b) => b.status === "open" || b.status === "in-progress").length > 0 && (
            <span className="px-1.5 py-0.5 text-[10px] font-medium rounded-full bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
              {bugFiles.filter((b) => b.status === "open" || b.status === "in-progress").length}
            </span>
          )}
        </div>
        <Link
          href="/bugs/new"
          className="p-1 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
          title="Report bug"
        >
          <Plus className="h-3.5 w-3.5" />
        </Link>
      </div>

      <Link
        href="/bugs"
        className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium transition-colors ${
          pathname === "/bugs" || pathname.startsWith("/bugs/")
            ? "bg-primary/10 text-primary"
            : "text-muted-foreground hover:text-foreground hover:bg-accent/30"
        }`}
      >
        <Bug className="h-4 w-4" />
        <span>All Bugs</span>
      </Link>

      {/* Releases Section */}
      <div className="flex items-center justify-between mt-6 mb-2 px-2">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Releases
          </span>
          {releaseFiles.filter((r) => r.status === "draft" || r.status === "testing").length > 0 && (
            <span className="px-1.5 py-0.5 text-[10px] font-medium rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
              {releaseFiles.filter((r) => r.status === "draft" || r.status === "testing").length}
            </span>
          )}
        </div>
        <Link
          href="/releases/new"
          className="p-1 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
          title="New release"
        >
          <Plus className="h-3.5 w-3.5" />
        </Link>
      </div>

      <Link
        href="/releases"
        className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium transition-colors ${
          pathname === "/releases" || pathname.startsWith("/releases/")
            ? "bg-primary/10 text-primary"
            : "text-muted-foreground hover:text-foreground hover:bg-accent/30"
        }`}
      >
        <Rocket className="h-4 w-4" />
        <span>All Releases</span>
      </Link>

      {/* Tools Section */}
      <div className="mt-6 px-2">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Tools
        </span>
      </div>
      <div className="mt-2 space-y-0.5">
        {[
          { href: "/freshness", icon: <ShieldCheck className="h-4 w-4" />, label: "Doc Freshness" },
          { href: "/schema", icon: <Database className="h-4 w-4" />, label: "Schema Browser" },
          { href: "/apps", icon: <AppWindow className="h-4 w-4" />, label: "App Configs" },
          { href: "/commands", icon: <Terminal className="h-4 w-4" />, label: "Commands" },
        ].map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors ${
                isActive
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/30"
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
