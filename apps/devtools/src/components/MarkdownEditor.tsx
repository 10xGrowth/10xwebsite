"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { MarkdownRenderer } from "./MarkdownRenderer";
import {
  Eye,
  Edit3,
  Save,
  X,
  Trash2,
  Bold,
  Italic,
  Strikethrough,
  Heading1,
  Heading2,
  Heading3,
  Code,
  Link,
  Image,
  List,
  ListOrdered,
  CheckSquare,
  Quote,
  Minus,
  Table,
} from "lucide-react";

interface MarkdownEditorProps {
  initialContent: string;
  slug: string;
  apiEndpoint: "/api/devnotes" | "/api/backlog" | "/api/bugs" | "/api/releases";
  backUrl: string;
  isNew?: boolean;
}

type FormatAction = {
  icon: React.ReactNode;
  label: string;
  action: (
    textarea: HTMLTextAreaElement,
    content: string,
    setContent: (s: string) => void
  ) => void;
};

function wrapSelection(
  textarea: HTMLTextAreaElement,
  content: string,
  setContent: (s: string) => void,
  before: string,
  after: string,
  placeholder: string
) {
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const selected = content.substring(start, end);
  const text = selected || placeholder;
  const newContent =
    content.substring(0, start) + before + text + after + content.substring(end);
  setContent(newContent);
  requestAnimationFrame(() => {
    textarea.focus();
    const newStart = start + before.length;
    const newEnd = newStart + text.length;
    textarea.setSelectionRange(newStart, newEnd);
  });
}

function insertAtLineStart(
  textarea: HTMLTextAreaElement,
  content: string,
  setContent: (s: string) => void,
  prefix: string
) {
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const lineStart = content.lastIndexOf("\n", start - 1) + 1;
  const lineEnd = content.indexOf("\n", end);
  const actualEnd = lineEnd === -1 ? content.length : lineEnd;
  const selectedLines = content.substring(lineStart, actualEnd);
  const newLines = selectedLines
    .split("\n")
    .map((line) => prefix + line)
    .join("\n");
  const newContent = content.substring(0, lineStart) + newLines + content.substring(actualEnd);
  setContent(newContent);
  requestAnimationFrame(() => {
    textarea.focus();
    textarea.setSelectionRange(lineStart, lineStart + newLines.length);
  });
}

const ICON_SIZE = "h-3.5 w-3.5";

const FORMAT_ACTIONS: (FormatAction | "separator")[] = [
  {
    icon: <Bold className={ICON_SIZE} />,
    label: "Bold (Ctrl+B)",
    action: (ta, c, s) => wrapSelection(ta, c, s, "**", "**", "bold text"),
  },
  {
    icon: <Italic className={ICON_SIZE} />,
    label: "Italic (Ctrl+I)",
    action: (ta, c, s) => wrapSelection(ta, c, s, "_", "_", "italic text"),
  },
  {
    icon: <Strikethrough className={ICON_SIZE} />,
    label: "Strikethrough",
    action: (ta, c, s) => wrapSelection(ta, c, s, "~~", "~~", "strikethrough"),
  },
  "separator",
  {
    icon: <Heading1 className={ICON_SIZE} />,
    label: "Heading 1",
    action: (ta, c, s) => insertAtLineStart(ta, c, s, "# "),
  },
  {
    icon: <Heading2 className={ICON_SIZE} />,
    label: "Heading 2",
    action: (ta, c, s) => insertAtLineStart(ta, c, s, "## "),
  },
  {
    icon: <Heading3 className={ICON_SIZE} />,
    label: "Heading 3",
    action: (ta, c, s) => insertAtLineStart(ta, c, s, "### "),
  },
  "separator",
  {
    icon: <List className={ICON_SIZE} />,
    label: "Bullet List",
    action: (ta, c, s) => insertAtLineStart(ta, c, s, "- "),
  },
  {
    icon: <ListOrdered className={ICON_SIZE} />,
    label: "Numbered List",
    action: (ta, c, s) => insertAtLineStart(ta, c, s, "1. "),
  },
  {
    icon: <CheckSquare className={ICON_SIZE} />,
    label: "Task List",
    action: (ta, c, s) => insertAtLineStart(ta, c, s, "- [ ] "),
  },
  "separator",
  {
    icon: <Code className={ICON_SIZE} />,
    label: "Inline Code",
    action: (ta, c, s) => {
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const selected = c.substring(start, end);
      if (selected.includes("\n")) {
        wrapSelection(ta, c, s, "```\n", "\n```", "code");
      } else {
        wrapSelection(ta, c, s, "`", "`", "code");
      }
    },
  },
  {
    icon: <Quote className={ICON_SIZE} />,
    label: "Blockquote",
    action: (ta, c, s) => insertAtLineStart(ta, c, s, "> "),
  },
  "separator",
  {
    icon: <Link className={ICON_SIZE} />,
    label: "Link",
    action: (ta, c, s) => {
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const selected = c.substring(start, end);
      const text = selected || "link text";
      const newContent =
        c.substring(0, start) + `[${text}](url)` + c.substring(end);
      s(newContent);
      requestAnimationFrame(() => {
        ta.focus();
        if (selected) {
          const urlStart = start + text.length + 3;
          ta.setSelectionRange(urlStart, urlStart + 3);
        } else {
          const textStart = start + 1;
          ta.setSelectionRange(textStart, textStart + text.length);
        }
      });
    },
  },
  {
    icon: <Image className={ICON_SIZE} />,
    label: "Image",
    action: (ta, c, s) => {
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const selected = c.substring(start, end);
      const alt = selected || "alt text";
      const newContent =
        c.substring(0, start) + `![${alt}](url)` + c.substring(end);
      s(newContent);
      requestAnimationFrame(() => {
        ta.focus();
        const urlStart = start + alt.length + 4;
        ta.setSelectionRange(urlStart, urlStart + 3);
      });
    },
  },
  "separator",
  {
    icon: <Minus className={ICON_SIZE} />,
    label: "Horizontal Rule",
    action: (ta, c, s) => {
      const start = ta.selectionStart;
      const before = c.substring(0, start);
      const after = c.substring(start);
      const needsNewline = before.length > 0 && !before.endsWith("\n");
      const insert = (needsNewline ? "\n" : "") + "\n---\n\n";
      s(before + insert + after);
      requestAnimationFrame(() => {
        ta.focus();
        const pos = start + insert.length;
        ta.setSelectionRange(pos, pos);
      });
    },
  },
  {
    icon: <Table className={ICON_SIZE} />,
    label: "Table",
    action: (ta, c, s) => {
      const start = ta.selectionStart;
      const before = c.substring(0, start);
      const after = c.substring(ta.selectionEnd);
      const needsNewline = before.length > 0 && !before.endsWith("\n");
      const table =
        (needsNewline ? "\n" : "") +
        "\n| Header | Header |\n| ------ | ------ |\n| Cell   | Cell   |\n\n";
      s(before + table + after);
      requestAnimationFrame(() => {
        ta.focus();
        const pos = start + table.length;
        ta.setSelectionRange(pos, pos);
      });
    },
  },
];

export function MarkdownEditor({
  initialContent,
  slug,
  apiEndpoint,
  backUrl,
  isNew = false,
}: MarkdownEditorProps) {
  const router = useRouter();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [content, setContent] = useState(initialContent);
  const [showPreview, setShowPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    try {
      const method = isNew ? "POST" : "PUT";
      const res = await fetch(apiEndpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, content }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to save");
      }
      router.push(backUrl);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this file? This cannot be undone.")) {
      return;
    }
    setError(null);
    try {
      const res = await fetch(`${apiEndpoint}?slug=${encodeURIComponent(slug)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to delete");
      }
      router.push("/");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  };

  const handleCancel = () => {
    if (content !== initialContent && !confirm("Discard unsaved changes?")) {
      return;
    }
    router.push(backUrl);
  };

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      const ta = e.currentTarget;
      // Ctrl+B — Bold
      if (e.ctrlKey && e.key === "b") {
        e.preventDefault();
        wrapSelection(ta, content, setContent, "**", "**", "bold text");
      }
      // Ctrl+I — Italic
      if (e.ctrlKey && e.key === "i") {
        e.preventDefault();
        wrapSelection(ta, content, setContent, "_", "_", "italic text");
      }
      // Ctrl+S — Save
      if (e.ctrlKey && e.key === "s") {
        e.preventDefault();
        handleSave();
      }
      // Tab — indent
      if (e.key === "Tab") {
        e.preventDefault();
        const start = ta.selectionStart;
        const end = ta.selectionEnd;
        const newContent =
          content.substring(0, start) + "  " + content.substring(end);
        setContent(newContent);
        requestAnimationFrame(() => {
          ta.setSelectionRange(start + 2, start + 2);
        });
      }
    },
    [content, handleSave]
  );

  // Extract just the markdown body (after frontmatter) for preview
  const previewContent = content.replace(/^---[\s\S]*?---\n?/, "");

  return (
    <div className="space-y-3">
      {/* Top Toolbar — Mode + Actions */}
      <div className="flex items-center gap-2 sticky top-0 z-10 bg-background py-2 border-b border-border">
        <button
          onClick={() => setShowPreview(false)}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md transition-colors ${
            !showPreview
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
          }`}
        >
          <Edit3 className="h-3.5 w-3.5" />
          Edit
        </button>
        <button
          onClick={() => setShowPreview(true)}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md transition-colors ${
            showPreview
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
          }`}
        >
          <Eye className="h-3.5 w-3.5" />
          Preview
        </button>

        <div className="flex-1" />

        {!isNew && (
          <button
            onClick={handleDelete}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md text-destructive hover:bg-destructive/10 transition-colors"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete
          </button>
        )}

        <button
          onClick={handleCancel}
          className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors"
        >
          <X className="h-3.5 w-3.5" />
          Cancel
        </button>

        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-1.5 px-4 py-1.5 text-sm rounded-md bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors"
        >
          <Save className="h-3.5 w-3.5" />
          {saving ? "Saving..." : "Save"}
        </button>
      </div>

      {error && (
        <div className="px-3 py-2 text-sm bg-destructive/10 text-destructive rounded-md border border-destructive/20">
          {error}
        </div>
      )}

      {/* Editor / Preview */}
      {showPreview ? (
        <MarkdownRenderer content={previewContent} />
      ) : (
        <div className="border border-border rounded-lg overflow-hidden">
          {/* Formatting Toolbar */}
          <div className="flex items-center gap-0.5 px-2 py-1.5 bg-muted/50 border-b border-border flex-wrap">
            {FORMAT_ACTIONS.map((item, i) => {
              if (item === "separator") {
                return (
                  <div
                    key={`sep-${i}`}
                    className="w-px h-5 bg-border mx-1"
                  />
                );
              }
              return (
                <button
                  key={item.label}
                  title={item.label}
                  onClick={() => {
                    const ta = textareaRef.current;
                    if (ta) item.action(ta, content, setContent);
                  }}
                  className="p-1.5 rounded hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.icon}
                </button>
              );
            })}
          </div>

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full min-h-[calc(100vh-260px)] p-4 font-mono text-sm bg-card resize-y focus:outline-none"
            spellCheck={false}
          />
        </div>
      )}
    </div>
  );
}
