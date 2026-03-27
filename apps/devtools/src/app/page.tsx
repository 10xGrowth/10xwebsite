import { readReadme } from "@/lib/markdown";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

export default function HomePage() {
  const readme = readReadme();

  if (!readme) {
    return (
      <div className="text-center py-20 text-muted-foreground">
        <p>No developer/README.md found.</p>
      </div>
    );
  }

  return <MarkdownRenderer content={readme.content} />;
}
