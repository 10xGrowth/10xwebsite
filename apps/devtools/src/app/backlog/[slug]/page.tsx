import { notFound } from "next/navigation";
import { readBacklogFile } from "@/lib/markdown";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { DocBreadcrumb } from "@/components/DocBreadcrumb";
import { DocActions } from "@/components/DocActions";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BacklogPage({ params }: PageProps) {
  const { slug } = await params;
  const doc = readBacklogFile(slug);

  if (!doc) {
    notFound();
  }

  const title = (doc.frontmatter.title as string) || slug;

  return (
    <>
      <div className="flex items-start justify-between gap-4 mb-2">
        <DocBreadcrumb items={[{ label: "Backlog" }, { label: title }]} />
        <DocActions
          slug={slug}
          apiEndpoint="/api/backlog"
          editUrl={`/backlog/edit/${slug}`}
        />
      </div>
      <MarkdownRenderer content={doc.content} />
    </>
  );
}
