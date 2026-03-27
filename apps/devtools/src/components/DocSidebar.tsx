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
} from "lucide-react";
import { useState } from "react";
import type { DocTree, BacklogEntry } from "@/lib/types";

const SECTION_ICONS: Record<string, React.ReactNode> = {
  "Global Configuration": <BookOpen className="h-4 w-4" />,
  Packages: <Package className="h-4 w-4" />,
  Apps: <AppWindow className="h-4 w-4" />,
  Guides: <Compass className="h-4 w-4" />,
};

const SECTION_ORDER = ["Global Configuration", "Packages", "Apps", "Guides"];

interface DocSidebarProps {
  docTree: DocTree;
  backlogFiles: BacklogEntry[];
}

export function DocSidebar({ docTree, backlogFiles }: DocSidebarProps) {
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

  const sortedSections = SECTION_ORDER.filter((s) => docTree[s]?.length);

  return (
    <aside className="w-64 h-full overflow-y-auto border-r border-border bg-card px-3 py-4">
      {/* Header */}
      <Link href="/" className="flex items-center gap-2 px-2 mb-6">
        <FileCode2 className="h-5 w-5 text-primary" />
        <span className="font-semibold text-lg">DevTools</span>
      </Link>

      {/* Documentation Sections */}
      <div className="mb-2 px-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        Documentation
      </div>

      {sortedSections.map((section) => (
        <div key={section} className="mb-1">
          <button
            onClick={() => toggle(section)}
            className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium hover:bg-accent/50 transition-colors"
          >
            {SECTION_ICONS[section]}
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
      <div className="mt-6 mb-2 px-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        Backlog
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
    </aside>
  );
}
