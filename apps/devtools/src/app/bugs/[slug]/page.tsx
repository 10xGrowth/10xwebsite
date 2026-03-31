import { notFound } from "next/navigation";
import { readBugFile } from "@/lib/markdown";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { DocBreadcrumb } from "@/components/DocBreadcrumb";
import { DocActions } from "@/components/DocActions";

export const dynamic = "force-dynamic";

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

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BugDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const doc = readBugFile(slug);

  if (!doc) {
    notFound();
  }

  const title = (doc.frontmatter.title as string) || slug;
  const severity = (doc.frontmatter.severity as string) || "medium";
  const status = (doc.frontmatter.status as string) || "open";
  const app = (doc.frontmatter.app as string) || "";
  const reporter = (doc.frontmatter.reporter as string) || "";
  const created = (doc.frontmatter.created as string) || "";

  return (
    <>
      <div className="flex items-start justify-between gap-4 mb-2">
        <DocBreadcrumb items={[{ label: "Bugs", href: "/bugs" }, { label: title }]} />
        <DocActions
          slug={slug}
          apiEndpoint="/api/bugs"
          editUrl={`/bugs/edit/${slug}`}
        />
      </div>

      {/* Metadata badges */}
      <div className="flex items-center gap-2 flex-wrap mb-6">
        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${SEVERITY_COLORS[severity] || ""}`}>
          {severity}
        </span>
        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[status] || ""}`}>
          {status}
        </span>
        {app && (
          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-accent text-muted-foreground">
            {app}
          </span>
        )}
        {reporter && (
          <span className="text-xs text-muted-foreground">
            Reported by <span className="font-medium text-foreground">{reporter}</span>
          </span>
        )}
        {created && (
          <span className="text-xs text-muted-foreground">&middot; {created}</span>
        )}
      </div>

      <MarkdownRenderer content={doc.content} />
    </>
  );
}
