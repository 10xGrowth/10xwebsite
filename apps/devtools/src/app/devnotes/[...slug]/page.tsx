import { notFound } from "next/navigation";
import { readMarkdownFile } from "@/lib/markdown";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { DocBreadcrumb } from "@/components/DocBreadcrumb";

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

export default async function DevnotesPage({ params }: PageProps) {
  const { slug } = await params;
  const doc = readMarkdownFile(slug);

  if (!doc) {
    notFound();
  }

  const title = (doc.frontmatter.title as string) || slug[slug.length - 1];
  const section = (doc.frontmatter.section as string) || "";

  const breadcrumbItems = [];
  if (section) {
    breadcrumbItems.push({ label: section });
  }
  breadcrumbItems.push({ label: title });

  return (
    <>
      <DocBreadcrumb items={breadcrumbItems} />
      <MarkdownRenderer content={doc.content} />
    </>
  );
}
