"use client";

import { useRouter } from "next/navigation";
import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";

interface DocActionsProps {
  slug: string;
  apiEndpoint: "/api/devnotes" | "/api/backlog" | "/api/bugs" | "/api/releases";
  editUrl: string;
}

export function DocActions({ slug, apiEndpoint, editUrl }: DocActionsProps) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this file? This cannot be undone.")) {
      return;
    }
    setDeleting(true);
    try {
      const res = await fetch(`${apiEndpoint}?slug=${encodeURIComponent(slug)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const data = await res.json();
        alert(data.error || "Failed to delete");
        return;
      }
      router.push("/");
      router.refresh();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => router.push(editUrl)}
        className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md border border-border text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors"
      >
        <Pencil className="h-3.5 w-3.5" />
        Edit
      </button>
      <button
        onClick={handleDelete}
        disabled={deleting}
        className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md border border-border text-destructive hover:bg-destructive/10 disabled:opacity-50 transition-colors"
      >
        <Trash2 className="h-3.5 w-3.5" />
        {deleting ? "Deleting..." : "Delete"}
      </button>
    </div>
  );
}
