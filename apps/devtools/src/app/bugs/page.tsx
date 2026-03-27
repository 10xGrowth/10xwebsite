import { getBugFiles } from "@/lib/markdown";
import { DocBreadcrumb } from "@/components/DocBreadcrumb";
import { BugList } from "@/components/BugFilters";
import { Bug } from "lucide-react";

export const dynamic = "force-dynamic";

export default function BugsPage() {
  const bugs = getBugFiles();

  const openCount = bugs.filter((b) => b.status === "open" || b.status === "in-progress").length;

  return (
    <>
      <DocBreadcrumb items={[{ label: "Bugs" }]} />
      <div className="flex items-center gap-3 mb-6">
        <Bug className="h-6 w-6 text-primary" />
        <div>
          <h1 className="text-2xl font-bold">Bug Tracker</h1>
          <p className="text-sm text-muted-foreground">
            {bugs.length} total &middot; {openCount} open
          </p>
        </div>
      </div>
      <BugList bugs={bugs} />
    </>
  );
}
