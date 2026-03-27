import { notFound } from "next/navigation";
import { readRawBacklogFile, readBacklogFile } from "@/lib/markdown";
import { DocBreadcrumb } from "@/components/DocBreadcrumb";
import { MarkdownEditor } from "@/components/MarkdownEditor";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function EditBacklogPage({ params }: PageProps) {
  const { slug } = await params;
  const raw = readRawBacklogFile(slug);

  if (raw === null) {
    notFound();
  }

  const doc = readBacklogFile(slug);
  const title = (doc?.frontmatter.title as string) || slug;

  return (
    <>
      <DocBreadcrumb items={[{ label: "Backlog" }, { label: title }, { label: "Edit" }]} />
      <MarkdownEditor
        initialContent={raw}
        slug={slug}
        apiEndpoint="/api/backlog"
        backUrl={`/backlog/${slug}`}
      />
    </>
  );
}
