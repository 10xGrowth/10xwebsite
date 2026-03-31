import { notFound } from "next/navigation";
import { readRawMarkdownFile, readMarkdownFile } from "@/lib/markdown";
import { DocBreadcrumb } from "@/components/DocBreadcrumb";
import { MarkdownEditor } from "@/components/MarkdownEditor";

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

export default async function EditDevnotePage({ params }: PageProps) {
  const { slug } = await params;
  const raw = readRawMarkdownFile(slug);

  if (raw === null) {
    notFound();
  }

  const doc = readMarkdownFile(slug);
  const title = (doc?.frontmatter.title as string) || slug[slug.length - 1];
  const section = (doc?.frontmatter.section as string) || "";

  const breadcrumbItems = [];
  if (section) breadcrumbItems.push({ label: section });
  breadcrumbItems.push({ label: title });
  breadcrumbItems.push({ label: "Edit" });

  return (
    <>
      <DocBreadcrumb items={breadcrumbItems} />
      <MarkdownEditor
        initialContent={raw}
        slug={slug.join("/")}
        apiEndpoint="/api/devnotes"
        backUrl={`/devnotes/${slug.join("/")}`}
      />
    </>
  );
}
