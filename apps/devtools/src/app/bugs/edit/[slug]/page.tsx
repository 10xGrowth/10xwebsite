import { notFound } from "next/navigation";
import { readRawBugFile, readBugFile } from "@/lib/markdown";
import { DocBreadcrumb } from "@/components/DocBreadcrumb";
import { MarkdownEditor } from "@/components/MarkdownEditor";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function EditBugPage({ params }: PageProps) {
  const { slug } = await params;
  const raw = readRawBugFile(slug);

  if (raw === null) {
    notFound();
  }

  const doc = readBugFile(slug);
  const title = (doc?.frontmatter.title as string) || slug;

  return (
    <>
      <DocBreadcrumb items={[{ label: "Bugs", href: "/bugs" }, { label: title }, { label: "Edit" }]} />
      <MarkdownEditor
        initialContent={raw}
        slug={slug}
        apiEndpoint="/api/bugs"
        backUrl={`/bugs/${slug}`}
      />
    </>
  );
}
