import { notFound } from "next/navigation";
import { readReleaseFile } from "@/lib/markdown";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { DocBreadcrumb } from "@/components/DocBreadcrumb";
import { DocActions } from "@/components/DocActions";
import { Tag, GitCommit, Users, Calendar } from "lucide-react";

export const dynamic = "force-dynamic";

const STATUS_COLORS: Record<string, string> = {
  draft: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  testing: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  released: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ReleaseDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const doc = readReleaseFile(slug);

  if (!doc) {
    notFound();
  }

  const title = (doc.frontmatter.title as string) || slug;
  const status = (doc.frontmatter.status as string) || "draft";
  const version = (doc.frontmatter.version as string) || "";
  const created = (doc.frontmatter.created as string) || "";
  const released = (doc.frontmatter.released as string) || "";
  const commits = (doc.frontmatter.commits as number) || 0;
  const contributors = (doc.frontmatter.contributors as string[]) || [];
  const apps = (doc.frontmatter.apps as string[]) || [];
  const packages = (doc.frontmatter.packages as string[]) || [];

  return (
    <>
      <div className="flex items-start justify-between gap-4 mb-2">
        <DocBreadcrumb items={[{ label: "Releases", href: "/releases" }, { label: title }]} />
        <DocActions
          slug={slug}
          apiEndpoint="/api/releases"
          editUrl={`/releases/edit/${slug}`}
        />
      </div>

      {/* Metadata */}
      <div className="flex items-center gap-2 flex-wrap mb-4">
        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[status] || ""}`}>
          {status}
        </span>
        {version && (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-accent text-muted-foreground">
            <Tag className="h-3 w-3" />
            v{version}
          </span>
        )}
        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
          <GitCommit className="h-3 w-3" />
          {commits} commits
        </span>
        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
          <Users className="h-3 w-3" />
          {contributors.length} contributors
        </span>
        {created && (
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            Created {created}
          </span>
        )}
        {released && (
          <span className="text-xs text-green-600 dark:text-green-400 font-medium">
            &middot; Released {released}
          </span>
        )}
      </div>

      {/* Apps & Packages pills */}
      {(apps.length > 0 || packages.length > 0) && (
        <div className="flex items-center gap-1.5 flex-wrap mb-6">
          {apps.map((app) => (
            <span
              key={app}
              className="px-2 py-0.5 rounded text-[11px] font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
            >
              {app}
            </span>
          ))}
          {packages.map((pkg) => (
            <span
              key={pkg}
              className="px-2 py-0.5 rounded text-[11px] font-medium bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400"
            >
              @platform/{pkg}
            </span>
          ))}
        </div>
      )}

      <MarkdownRenderer content={doc.content} />
    </>
  );
}
