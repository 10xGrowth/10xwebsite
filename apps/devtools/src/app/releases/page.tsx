import { getReleaseFiles } from "@/lib/markdown";
import { DocBreadcrumb } from "@/components/DocBreadcrumb";
import { ReleaseList } from "@/components/ReleaseList";
import { Rocket } from "lucide-react";

export const dynamic = "force-dynamic";

export default function ReleasesPage() {
  const releases = getReleaseFiles();

  const draftCount = releases.filter((r) => r.status === "draft" || r.status === "testing").length;

  return (
    <>
      <DocBreadcrumb items={[{ label: "Releases" }]} />
      <div className="flex items-center gap-3 mb-6">
        <Rocket className="h-6 w-6 text-primary" />
        <div>
          <h1 className="text-2xl font-bold">Release Notes</h1>
          <p className="text-sm text-muted-foreground">
            {releases.length} total &middot; {draftCount} pending
          </p>
        </div>
      </div>
      <ReleaseList releases={releases} />
    </>
  );
}
