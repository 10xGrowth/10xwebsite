import { notFound } from "next/navigation";
import { readBacklogFile } from "@/lib/markdown";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { DocBreadcrumb } from "@/components/DocBreadcrumb";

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
      <DocBreadcrumb items={[{ label: "Backlog" }, { label: title }]} />
      <MarkdownRenderer content={doc.content} />
    </>
  );
}
