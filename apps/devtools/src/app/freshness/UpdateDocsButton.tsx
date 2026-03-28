"use client";

import { useState } from "react";
import { RefreshCw, Wand2 } from "lucide-react";

interface UpdateDocsButtonProps {
  staleCount: number;
  /** Optional: target a specific doc category or path */
  target?: string;
  /** Button label override */
  label?: string;
  /** Compact mode for inline buttons */
  compact?: boolean;
}

export function UpdateDocsButton({
  staleCount,
  target,
  label,
  compact = false,
}: UpdateDocsButtonProps) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    updates?: { docPath: string; sourceLabel: string; category: string }[];
    error?: string;
  } | null>(null);

  async function handleClick() {
    setLoading(true);
    setResult(null);

    try {
      const body = target ? { targets: [target] } : {};
      const res = await fetch("/api/docs/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        setResult({ error: data.error || "Failed to analyze docs" });
      } else {
        setResult({ updates: data.updates });
      }
    } catch (err) {
      setResult({ error: "Network error" });
    } finally {
      setLoading(false);
    }
  }

  if (compact) {
    return (
      <button
        onClick={handleClick}
        disabled={loading}
        className="inline-flex items-center gap-1 text-xs text-primary hover:underline disabled:opacity-50"
        title="Analyze this doc for updates"
      >
        <Wand2 className="h-3 w-3" />
        {loading ? "Analyzing..." : label || "Analyze"}
      </button>
    );
  }

  return (
    <div className="space-y-3">
      <button
        onClick={handleClick}
        disabled={loading || staleCount === 0}
        className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 disabled:opacity-50 transition-opacity"
      >
        <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
        {loading
          ? "Analyzing stale docs..."
          : label || `Analyze ${staleCount} Stale Doc${staleCount === 1 ? "" : "s"}`}
      </button>

      {result?.error && (
        <div className="bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-sm px-3 py-2 rounded-lg">
          {result.error}
        </div>
      )}

      {result?.updates && result.updates.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-4 space-y-2">
          <h4 className="text-sm font-medium">
            {result.updates.length} doc{result.updates.length === 1 ? "" : "s"} analyzed
          </h4>
          <p className="text-xs text-muted-foreground">
            Generator data collected for each doc. Use <code className="bg-accent px-1 py-0.5 rounded">/update-docs</code> in Claude Code to generate updated content, or edit manually in the DevTools editor.
          </p>
          <ul className="text-sm space-y-1">
            {result.updates.map((u) => (
              <li key={u.docPath} className="flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-amber-500" />
                <span className="font-mono text-xs">{u.docPath}</span>
                <span className="text-muted-foreground text-xs">({u.category})</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {result?.updates && result.updates.length === 0 && (
        <div className="text-sm text-green-600 dark:text-green-400">
          All docs are up to date!
        </div>
      )}
    </div>
  );
}
