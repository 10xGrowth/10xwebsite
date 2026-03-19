import type { Metadata } from "next";
import { DirectoryListing } from "@platform/community";

export const metadata: Metadata = {
  title: "Problems",
  description: "Browse problems seeking solutions in the 10xGrowth community.",
};

export default function ProblemsPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <DirectoryListing
            postType="problem"
            title="Problems Directory"
            description="Real-world problems seeking innovative solutions."
            searchPlaceholder="Search by domain, description..."
            facets={[
              {
                label: "Status",
                key: "status",
                metadataKey: "status",
                options: [
                  { label: "Open", value: "open" },
                  { label: "In Progress", value: "in-progress" },
                  { label: "Solved", value: "solved" },
                ],
              },
              {
                label: "Severity",
                key: "severity",
                metadataKey: "severity",
                options: [
                  { label: "Low", value: "low" },
                  { label: "Medium", value: "medium" },
                  { label: "High", value: "high" },
                  { label: "Critical", value: "critical" },
                ],
              },
            ]}
          />
        </div>
      </main>
    </div>
  );
}
