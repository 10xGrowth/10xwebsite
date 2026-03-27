import { notFound } from "next/navigation";
import { readRawReleaseFile, readReleaseFile } from "@/lib/markdown";
import { DocBreadcrumb } from "@/components/DocBreadcrumb";
import { MarkdownEditor } from "@/components/MarkdownEditor";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function EditReleasePage({ params }: PageProps) {
  const { slug } = await params;
  const raw = readRawReleaseFile(slug);

  if (raw === null) {
    notFound();
  }

  const doc = readReleaseFile(slug);
  const title = (doc?.frontmatter.title as string) || slug;

  return (
    <>
      <DocBreadcrumb items={[{ label: "Releases", href: "/releases" }, { label: title }, { label: "Edit" }]} />
      <MarkdownEditor
        initialContent={raw}
        slug={slug}
        apiEndpoint="/api/releases"
        backUrl={`/releases/${slug}`}
      />
    </>
  );
}
